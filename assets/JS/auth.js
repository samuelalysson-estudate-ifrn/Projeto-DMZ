/**
 * ByteLink - Autenticação e painel do cliente (simulado)
 */
const AuthModule = (function () {
  'use strict';

  const SESSION_KEY = 'bytelink_session';

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const session = JSON.parse(raw);
      if (session.expires && Date.now() > session.expires) {
        logout();
        return null;
      }
      return session;
    } catch {
      return null;
    }
  }

  function saveSession(user) {
    const session = {
      token: 'bl_' + Math.random().toString(36).slice(2),
      user,
      expires: Date.now() + 7 * 24 * 60 * 60 * 1000
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function login(cpf, password) {
    const digits = cpf.replace(/\D/g, '');
    const demo = ByteLink.demoUser;
    if (digits === demo.cpf && password === demo.password) {
      return saveSession({
        name: demo.name,
        plan: demo.plan,
        planSpeed: demo.planSpeed,
        connectionOnline: demo.connectionOnline,
        invoiceDue: demo.invoiceDue,
        invoiceStatus: demo.invoiceStatus,
        loyaltyPoints: demo.loyaltyPoints,
        tickets: demo.tickets,
        invoices: demo.invoices,
        pixCode: demo.pixCode,
        timeline: demo.timeline
      });
    }
    return null;
  }

  function badgeClass(status) {
    const map = {
      Aberto: 'badge--blue',
      'Em andamento': 'badge--yellow',
      Resolvido: 'badge--green',
      Cancelado: 'badge--gray'
    };
    return map[status] || 'badge--gray';
  }

  function renderTickets(user) {
    const list = document.getElementById('ticket-list');
    if (!list) return;
    const tickets = user.tickets || [];
    list.innerHTML = tickets
      .map(
        (t, i) => `
      <div class="ticket-item" data-ticket-index="${i}" tabindex="0" role="button" aria-label="Ver chamado ${t.id}">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">
          <strong>${t.id}</strong>
          <span class="badge ${badgeClass(t.status)}">${t.status}</span>
        </div>
        <p style="font-size:0.9rem;color:var(--text-muted);margin:0.25rem 0">${t.type}</p>
        <p style="font-size:0.85rem">Aberto: ${t.opened} | Previsão: ${t.eta}</p>
        <div class="ticket-progress" aria-hidden="true">
          ${[1, 2, 3, 4, 5].map((s) => `<span class="ticket-progress__step ${s <= t.progress ? 'ticket-progress__step--done' : ''} ${s === t.progress ? 'ticket-progress__step--current' : ''}"></span>`).join('')}
        </div>
      </div>`
      )
      .join('');

    list.querySelectorAll('.ticket-item').forEach((el) => {
      el.addEventListener('click', () => openTicketDetail(parseInt(el.dataset.ticketIndex, 10)));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') openTicketDetail(parseInt(el.dataset.ticketIndex, 10));
      });
    });
  }

  function openTicketDetail(index) {
    const session = getSession();
    if (!session) return;
    const t = session.user.tickets[index];
    if (!t) return;

    const body = document.getElementById('ticket-detail-body');
    const chat = document.getElementById('ticket-chat');
    const title = document.getElementById('modal-detail-title');

    if (title) title.textContent = t.id;
    if (body) {
      body.innerHTML = `<p><span class="badge ${badgeClass(t.status)}">${t.status}</span> ${t.type}</p>
        <p style="font-size:0.9rem;color:var(--text-muted)">Abertura: ${t.opened}</p>`;
    }
    if (chat) {
      chat.innerHTML = (t.messages || [])
        .map(
          (m) =>
            `<div class="chat-msg chat-msg--${m.from === 'tech' ? 'tech' : 'user'}">${m.text}<br><small>${m.time}</small></div>`
        )
        .join('') || '<p style="color:var(--text-muted)">Sem mensagens.</p>';
    }
    openModal('modal-ticket-detail');
  }

  function renderTimeline(timeline) {
    const el = document.getElementById('install-timeline');
    if (!el) return;
    el.innerHTML = timeline
      .map((item) => {
        let cls = 'timeline__item';
        if (item.done) cls += ' timeline__item--done';
        if (item.active) cls += ' timeline__item--active';
        const icon = item.done ? '✅' : item.active ? '🔄' : '⏳';
        return `<div class="${cls}">${icon} ${item.step}</div>`;
      })
      .join('');
  }

  function renderInvoices(invoices) {
    const el = document.getElementById('invoice-list');
    if (!el) return;
    el.innerHTML = invoices
      .map(
        (inv) => `
      <div class="ticket-item" style="cursor:default">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap">
          <strong>${inv.month}</strong>
          <span class="badge ${inv.status === 'Pago' ? 'badge--green' : inv.status === 'Vencido' ? 'badge--gray' : 'badge--yellow'}">${inv.status}</span>
        </div>
        <p>R$ ${inv.value.toFixed(2).replace('.', ',')} — Venc: ${inv.due}</p>
        <div style="display:flex;gap:0.5rem;margin-top:0.5rem">
          <button type="button" class="btn btn--ghost btn--sm btn-boleto" data-month="${inv.month}">2ª via boleto</button>
          <button type="button" class="btn btn--primary btn--sm btn-pix">Pix</button>
        </div>
      </div>`
      )
      .join('');

    el.querySelectorAll('.btn-boleto').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = window.open('', '_blank');
        w.document.write(`<html><body style="font-family:sans-serif;padding:2rem"><h1>ByteLink - 2ª Via Boleto</h1><p>Fatura: ${btn.dataset.month}</p><p>Linha digitável simulada: 34191.79001 01043.510047 91020.150008 4 84410026000</p></body></html>`);
      });
    });

    el.querySelectorAll('.btn-pix').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const session = getSession();
        const code = session?.user?.pixCode || '';
        try {
          await navigator.clipboard.writeText(code);
          ByteLink.toast('Código Pix copiado!');
        } catch {
          ByteLink.toast('Código: ' + code.slice(0, 40) + '...');
        }
      });
    });
  }

  function initTechMap() {
    const el = document.getElementById('tech-route-map');
    if (!el || typeof L === 'undefined') return;
    if (el._map) {
      el._map.remove();
      el._map = null;
    }
    const map = L.map(el).setView([-5.87, -35.22], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    L.marker([-5.882, -35.17]).addTo(map).bindPopup('Técnico Carlos Silva');
    L.marker([-5.868, -35.192]).addTo(map).bindPopup('Sua residência (simulado)');
    L.polyline(
      [
        [-5.882, -35.17],
        [-5.875, -35.18],
        [-5.868, -35.192]
      ],
      { color: '#0066FF', dashArray: '8 8' }
    ).addTo(map);
    el._map = map;
    setTimeout(() => map.invalidateSize(), 200);
  }

  function showDashboard(session) {
    document.getElementById('auth-login').hidden = true;
    document.getElementById('auth-dashboard').hidden = false;
    const u = session.user;

    document.getElementById('dash-name').textContent = u.name;
    document.getElementById('dash-plan').textContent = u.plan;
    document.getElementById('dash-points').textContent = u.loyaltyPoints.toLocaleString('pt-BR');

    const conn = document.getElementById('dash-connection');
    if (conn) {
      conn.innerHTML = u.connectionOnline
        ? '<span class="status-dot status-dot--online"></span> Online'
        : '<span class="status-dot status-dot--offline"></span> Offline';
    }

    const inv = document.getElementById('dash-invoice');
    if (inv) {
      inv.innerHTML = `${u.invoiceDue}<br><span class="badge badge--yellow">${u.invoiceStatus}</span>`;
    }

    renderTickets(u);
    renderTimeline(u.timeline);
    renderInvoices(u.invoices);
    initTechMap();
    ByteLink.refreshIcons();
  }

  function showLogin() {
    document.getElementById('auth-login').hidden = false;
    document.getElementById('auth-dashboard').hidden = true;
    const pass = document.getElementById('login-password');
    if (pass) pass.value = '';
  }

  function handleLogout() {
    logout();
    showLogin();
    ByteLink.toast('Você saiu da área do cliente.');
  }

  function openModal(id) {
    document.getElementById(id)?.classList.add('modal--open');
    ByteLink.refreshIcons();
  }

  function closeModals() {
    document.querySelectorAll('.modal').forEach((m) => m.classList.remove('modal--open'));
  }

  function bindTabs() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('tab-btn--active'));
        btn.classList.add('tab-btn--active');
        document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('tab-panel--active'));
        document.getElementById(`tab-${tab}`)?.classList.add('tab-panel--active');
        if (tab === 'installation') setTimeout(initTechMap, 100);
      });
    });
  }

  function bindModals() {
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModals);
    });
    document.getElementById('btn-forgot')?.addEventListener('click', () => openModal('modal-forgot'));
    document.getElementById('btn-first-access')?.addEventListener('click', () => openModal('modal-first'));

    document.getElementById('forgot-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      ByteLink.toast('Link de recuperação enviado por e-mail/SMS (simulado).');
      closeModals();
    });

    document.getElementById('first-access-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      ByteLink.toast('Cadastro realizado! Verifique seu e-mail.');
      closeModals();
    });

    document.getElementById('btn-new-ticket')?.addEventListener('click', () => openModal('modal-ticket'));

    document.getElementById('new-ticket-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const session = getSession();
      if (!session) return;
      const type = document.getElementById('ticket-type').value;
      const id = 'BL-' + Math.floor(10000 + Math.random() * 90000);
      session.user.tickets.unshift({
        id,
        type,
        status: 'Aberto',
        statusKey: 'open',
        opened: new Date().toISOString().slice(0, 10),
        eta: '—',
        progress: 1,
        messages: []
      });
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      renderTickets(session.user);
      closeModals();
      ByteLink.toast(`Chamado ${id} aberto!`);
    });
  }

  function init() {
    const cpfInput = document.getElementById('login-cpf');
    if (cpfInput) ByteLink.maskCPFInput(cpfInput);
    document.getElementById('forgot-cpf') && ByteLink.maskCPFInput(document.getElementById('forgot-cpf'));
    document.getElementById('first-cpf') && ByteLink.maskCPFInput(document.getElementById('first-cpf'));

    const session = getSession();
    if (session) showDashboard(session);
    else showLogin();

    const loginForm = document.getElementById('login-form');
    if (loginForm && !loginForm._authBound) {
      loginForm._authBound = true;
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cpf = document.getElementById('login-cpf').value;
        const pass = document.getElementById('login-password').value;
        const s = login(cpf, pass);
        if (s) {
          showDashboard(s);
          ByteLink.toast('Bem-vindo de volta!');
        } else {
          ByteLink.toast('CPF ou senha inválidos', 'error');
        }
      });
    }

    document.querySelectorAll('[data-logout]').forEach((btn) => {
      if (btn._logoutBound) return;
      btn._logoutBound = true;
      btn.addEventListener('click', handleLogout);
    });

    document.getElementById('settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      ByteLink.toast('Configurações salvas!');
    });

    bindTabs();
    bindModals();
    ByteLink.refreshIcons();
  }

  return { init, getSession, logout };
})();

window.AuthModule = AuthModule;

/**
 * Inicialização do formulário de contato
 */
function ContactInit() {
  const form = document.getElementById('contact-form');
  const citySelect = document.getElementById('contact-city');
  if (citySelect) {
    ByteLink.cities.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      citySelect.appendChild(opt);
    });
  }

  const phone = document.getElementById('contact-phone');
  if (phone) ByteLink.maskPhoneInput(phone);

  document.getElementById('contact-screenshot')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    const preview = document.getElementById('screenshot-preview');
    if (!file || !preview) return;
    const reader = new FileReader();
    reader.onload = () => {
      preview.src = reader.result;
      preview.hidden = false;
    };
    reader.readAsDataURL(file);
  });

  function validateField(id, validator, errorId, msg) {
    const input = document.getElementById(id);
    const err = document.getElementById(errorId);
    const ok = validator(input?.value || '');
    input?.classList.toggle('form-input--error', !ok);
    if (err) {
      err.hidden = ok;
      err.textContent = ok ? '' : msg;
    }
    return ok;
  }

  ['contact-name', 'contact-email', 'contact-phone', 'contact-message'].forEach((id) => {
    document.getElementById(id)?.addEventListener('blur', () => {
      if (id === 'contact-email') validateField(id, ByteLink.validateEmail, 'error-email', 'E-mail inválido');
      if (id === 'contact-message') validateField(id, (v) => v.length >= 20, 'error-message', 'Mínimo 20 caracteres');
      if (id === 'contact-name') validateField(id, (v) => v.trim().length >= 3, 'error-name', 'Nome obrigatório');
      if (id === 'contact-phone') validateField(id, (v) => v.replace(/\D/g, '').length >= 10, 'error-phone', 'Telefone inválido');
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok =
      validateField('contact-name', (v) => v.trim().length >= 3, 'error-name', 'Nome obrigatório') &&
      validateField('contact-email', ByteLink.validateEmail, 'error-email', 'E-mail inválido') &&
      validateField('contact-phone', (v) => v.replace(/\D/g, '').length >= 10, 'error-phone', 'Telefone inválido') &&
      validateField('contact-message', (v) => v.length >= 20, 'error-message', 'Mínimo 20 caracteres') &&
      document.getElementById('contact-city')?.value &&
      document.getElementById('contact-subject')?.value;

    if (!ok) {
      ByteLink.toast('Corrija os campos destacados', 'error');
      return;
    }

    form.hidden = true;
    const success = document.getElementById('contact-success');
    const protocol = document.getElementById('contact-protocol');
    if (success) success.hidden = false;
    if (protocol) protocol.textContent = ByteLink.generateProtocol();
    ByteLink.refreshIcons();
  });

  const mapEl = document.getElementById('contact-office-map');
  if (mapEl && typeof L !== 'undefined') {
    if (mapEl._map) mapEl._map.remove();
    const loc = ByteLink.officeLocation;
    const map = L.map(mapEl).setView([loc.lat, loc.lng], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    L.marker([loc.lat, loc.lng]).addTo(map).bindPopup(loc.address);
    mapEl._map = map;
    setTimeout(() => map.invalidateSize(), 200);
  }

  ByteLink.refreshIcons();
}

window.ContactInit = ContactInit;
