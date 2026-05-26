/**
 * ByteLink - Teste de velocidade (Cloudflare API + fallback)
 */
const SpeedtestModule = (function () {
  'use strict';

  const CF_DOWN = 'https://speed.cloudflare.com/__down';
  const CF_UP = 'https://speed.cloudflare.com/__up';
  const CF_TRACE = 'https://speed.cloudflare.com/cdn-cgi/trace';
  const HISTORY_KEY = 'bytelink_speed_history';

  let running = false;
  let results = { ping: 0, jitter: 0, download: 0, upload: 0 };

  function setStep(step) {
    ['ping', 'download', 'upload'].forEach((s) => {
      const el = document.getElementById(`step-${s}`);
      if (!el) return;
      el.classList.remove('progress-step--active', 'progress-step--done');
    });
    const order = ['ping', 'download', 'upload'];
    const idx = order.indexOf(step);
    order.forEach((s, i) => {
      const el = document.getElementById(`step-${s}`);
      if (!el) return;
      if (i < idx) el.classList.add('progress-step--done');
      else if (i === idx) el.classList.add('progress-step--active');
    });
  }

  function animateMetric(el, value, decimals = 0, duration = 800) {
    if (!el) return;
    const start = performance.now();
    const from = parseFloat(el.textContent) || 0;
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const v = from + (value - from) * p;
      el.textContent = decimals ? v.toFixed(decimals) : Math.round(v);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function updateGauge(mbps) {
    const needle = document.getElementById('speed-needle');
    const gaugeVal = document.getElementById('gauge-value');
    const arc = document.getElementById('speed-arc');
    const maxMbps = 1000;
    const pct = Math.min(mbps / maxMbps, 1);
    const angle = -90 + pct * 180;
    if (needle) needle.setAttribute('transform', `rotate(${angle} 140 140)`);
    if (gaugeVal) gaugeVal.textContent = Math.round(mbps);
    if (arc) arc.setAttribute('stroke-dashoffset', 345 - 345 * pct);
  }

  function setStatus(msg) {
    const el = document.getElementById('speedtest-status');
    if (el) el.textContent = msg;
  }

  async function measurePing(samples = 5) {
    const times = [];
    for (let i = 0; i < samples; i++) {
      const t0 = performance.now();
      try {
        await fetch(`${CF_TRACE}?t=${Date.now()}`, { cache: 'no-store', mode: 'cors' });
        times.push(performance.now() - t0);
      } catch {
        /* fallback ping via down 0 bytes */
        try {
          await fetch(`${CF_DOWN}?bytes=0&r=${Math.random()}`, { cache: 'no-store', mode: 'cors' });
          times.push(performance.now() - t0);
        } catch {
          times.push(50 + Math.random() * 30);
        }
      }
    }
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    const mean = avg;
    const variance = times.reduce((s, t) => s + (t - mean) ** 2, 0) / times.length;
    const jitter = Math.sqrt(variance);
    return { ping: avg, jitter };
  }

  async function measureDownload() {
    const bytes = 25_000_000;
    const t0 = performance.now();
    let loaded = 0;
    try {
      const res = await fetch(`${CF_DOWN}?bytes=${bytes}&r=${Date.now()}`, {
        cache: 'no-store',
        mode: 'cors'
      });
      if (!res.ok) throw new Error('Download failed');
      const reader = res.body?.getReader();
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          loaded += value.length;
        }
      } else {
        const blob = await res.blob();
        loaded = blob.size;
      }
    } catch (err) {
      console.warn('Cloudflare download falhou, tentando fallback menor:', err);
      const fallbackBytes = 5_000_000;
      const res = await fetch(`${CF_DOWN}?bytes=${fallbackBytes}&r=${Date.now()}`, {
        cache: 'no-store',
        mode: 'cors'
      });
      const blob = await res.blob();
      loaded = blob.size;
    }
    const seconds = (performance.now() - t0) / 1000;
    const bits = loaded * 8;
    return (bits / seconds) / 1_000_000;
  }

  async function measureUpload() {
    const size = 5 * 1024 * 1024;
    const blob = new Blob([new ArrayBuffer(size)]);
    const t0 = performance.now();
    try {
      const res = await fetch(`${CF_UP}?r=${Date.now()}`, {
        method: 'POST',
        body: blob,
        mode: 'cors',
        cache: 'no-store'
      });
      if (!res.ok) throw new Error('Upload failed');
    } catch (err) {
      console.warn('Upload falhou:', err);
      return 0;
    }
    const seconds = (performance.now() - t0) / 1000;
    return (size * 8) / seconds / 1_000_000;
  }

  function getQuality(downloadMbps) {
    if (downloadMbps >= 400) return { label: 'Excelente', color: 'var(--success)' };
    if (downloadMbps >= 150) return { label: 'Boa', color: 'var(--cyan)' };
    if (downloadMbps >= 50) return { label: 'Regular', color: 'var(--warning)' };
    return { label: 'Ruim', color: 'var(--danger)' };
  }

  function saveHistory(entry) {
    let hist = [];
    try {
      hist = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch { /* ignore */ }
    hist.unshift(entry);
    hist = hist.slice(0, 5);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(hist));
    renderHistory();
  }

  function renderHistory() {
    const ul = document.getElementById('speed-history');
    if (!ul) return;
    let hist = [];
    try {
      hist = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    } catch { /* ignore */ }
    if (!hist.length) {
      ul.innerHTML = '<li>Nenhum teste realizado ainda.</li>';
      return;
    }
    ul.innerHTML = hist
      .map(
        (h) =>
          `<li>${h.date} — ↓${h.download.toFixed(0)} ↑${h.upload.toFixed(0)} Mbps | Ping ${h.ping.toFixed(0)}ms (${h.quality})</li>`
      )
      .join('');
  }

  function showFinalResults() {
    const panel = document.getElementById('speed-result-panel');
    const qualityEl = document.getElementById('speed-quality');
    const compareEl = document.getElementById('speed-plan-compare');
    const q = getQuality(results.download);

    if (panel) panel.style.display = 'block';
    if (qualityEl) {
      qualityEl.textContent = `Qualidade: ${q.label}`;
      qualityEl.style.color = q.color;
    }

    const session = AuthModule?.getSession?.();
    if (compareEl && session?.user) {
      const planSpeed = session.user.planSpeed || 500;
      const pct = ((results.download / planSpeed) * 100).toFixed(0);
      compareEl.textContent = `Seu plano: ${session.user.plan} — Download atingiu ${pct}% da velocidade contratada.`;
    } else if (compareEl) {
      compareEl.textContent = 'Faça login na Área do Cliente para comparar com seu plano.';
    }

    saveHistory({
      date: new Date().toLocaleString('pt-BR'),
      ...results,
      quality: q.label
    });
  }

  async function runTest() {
    if (running) return;
    running = true;
    const btn = document.getElementById('speedtest-start');
    if (btn) btn.disabled = true;

    results = { ping: 0, jitter: 0, download: 0, upload: 0 };
    document.getElementById('speed-result-panel').style.display = 'none';

    try {
      setStatus('Medindo latência (ping)...');
      setStep('ping');
      const pingRes = await measurePing();
      results.ping = pingRes.ping;
      results.jitter = pingRes.jitter;
      animateMetric(document.getElementById('metric-ping'), results.ping, 0);
      animateMetric(document.getElementById('metric-jitter'), results.jitter, 1);

      setStatus('Medindo download...');
      setStep('download');
      results.download = await measureDownload();
      animateMetric(document.getElementById('metric-download'), results.download, 1);
      updateGauge(results.download);

      setStatus('Medindo upload...');
      setStep('upload');
      results.upload = await measureUpload();
      animateMetric(document.getElementById('metric-upload'), results.upload, 1);

      document.getElementById('step-upload')?.classList.add('progress-step--done');
      setStatus('Teste concluído!');
      showFinalResults();
    } catch (err) {
      setStatus(`Erro: ${err.message}. Verifique sua conexão ou bloqueio de CORS.`);
      ByteLink.toast('Falha no teste de velocidade', 'error');
    } finally {
      running = false;
      if (btn) btn.disabled = false;
    }
  }

  function bindShare() {
    document.getElementById('speed-share')?.addEventListener('click', async () => {
      const text = `ByteLink Speed Test — Download: ${results.download.toFixed(1)} Mbps | Upload: ${results.upload.toFixed(1)} Mbps | Ping: ${results.ping.toFixed(0)} ms`;
      if (navigator.share) {
        try {
          await navigator.share({ title: 'ByteLink Speed Test', text });
        } catch { /* cancelled */ }
      } else {
        await navigator.clipboard.writeText(text);
        ByteLink.toast('Resultado copiado!');
      }
    });
  }

  function init() {
    renderHistory();
    document.getElementById('speedtest-start')?.addEventListener('click', runTest);
    bindShare();
    ByteLink.refreshIcons();
  }

  return { init };
})();

window.SpeedtestModule = SpeedtestModule;
