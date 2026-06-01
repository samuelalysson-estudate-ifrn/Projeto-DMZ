/**
 * ByteLink - Mapa de cobertura e consulta por bairro
 */
const CoverageModule = (function () {
  'use strict';

  let map = null;

  const statusColors = {
    available: { color: '#22c55e', fill: '#22c55e' },
    expanding: { color: '#eab308', fill: '#eab308' },
    unavailable: { color: '#ef4444', fill: '#ef4444' }
  };

  function makePolygon(lat, lng, size = 0.008) {
    return [
      [lat - size, lng - size],
      [lat - size, lng + size],
      [lat + size, lng + size],
      [lat + size, lng - size]
    ];
  }

  function statusText(status) {
    if (status === 'available') return 'Cobertura disponível';
    if (status === 'expanding') return 'Em expansão';
    return 'Sem cobertura';
  }

  function initMap() {
    const el = document.getElementById('coverage-map');
    if (!el || typeof L === 'undefined') return;

    if (map) {
      map.remove();
      map = null;
    }

    map = L.map(el).setView([-5.7945, -35.211], 11);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    ByteLink.neighborhoods.forEach((n) => {
      const style = statusColors[n.status];
      const poly = L.polygon(makePolygon(n.lat, n.lng), {
        color: style.color,
        fillColor: style.fill,
        fillOpacity: 0.35,
        weight: 2
      }).addTo(map);

      const installMsg = n.installDays
        ? `Instalação: ${n.installDays}`
        : 'Entre na lista de espera';

      poly.bindPopup(
        `<b>${n.nome}</b><br>${statusText(n.status)}<br>${installMsg}`
      );
    });

    setTimeout(() => map.invalidateSize(), 300);
  }

  function showResult(neighborhood) {
    const resultEl = document.getElementById('coverage-result');
    const waitlist = document.getElementById('waitlist-section');
    if (!resultEl) return;

    if (!neighborhood) {
      resultEl.className = 'coverage-result coverage-result--visible coverage-result--unavailable';
      resultEl.innerHTML = '<strong>Bairro não encontrado</strong><p>Verifique o nome ou CEP e tente novamente.</p>';
      if (waitlist) waitlist.hidden = true;
      return;
    }

    const info = ByteLink.getStatusLabel(neighborhood.status);
    resultEl.className = `coverage-result coverage-result--visible ${info.class}`;
    let html = `<strong>${neighborhood.nome}</strong><p>${info.label}</p>`;
    if (neighborhood.installDays) {
      html += `<p>Prazo estimado: <strong>${neighborhood.installDays}</strong></p>`;
    } else {
      html += '<p>Entre na lista de espera para ser avisado quando a cobertura chegar.</p>';
    }
    resultEl.innerHTML = html;

    if (waitlist) {
      waitlist.hidden = neighborhood.status !== 'unavailable';
      const nbInput = document.getElementById('waitlist-neighborhood');
      if (nbInput) nbInput.value = neighborhood.nome;
    }

    if (map) {
      map.setView([neighborhood.lat, neighborhood.lng], 14);
    }
  }

  function bindEvents() {
    const searchBtn = document.getElementById('coverage-search-btn');
    const queryInput = document.getElementById('coverage-query');

    searchBtn?.addEventListener('click', () => {
      const q = queryInput?.value || '';
      const digits = q.replace(/\D/g, '');
      if (digits.length === 8) {
        const lookup = ByteLink.lookupCepCoverage(digits);
        showResult(lookup.valid ? lookup.neighborhood : null);
      } else {
        showResult(ByteLink.findNeighborhood(q));
      }
    });

    queryInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') searchBtn?.click();
    });

    const waitlistForm = document.getElementById('waitlist-form');
    waitlistForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('waitlist-email')?.value;
      if (!ByteLink.validateEmail(email)) {
        ByteLink.toast('E-mail inválido', 'error');
        return;
      }
      ByteLink.toast('Cadastro na lista de espera realizado com sucesso!');
      waitlistForm.reset();
    });

    const phoneInput = document.getElementById('waitlist-phone');
    if (phoneInput) ByteLink.maskPhoneInput(phoneInput);
  }

  function init() {
    initMap();
    bindEvents();
    ByteLink.refreshIcons();
  }

  return { init };
})();

window.CoverageModule = CoverageModule;
