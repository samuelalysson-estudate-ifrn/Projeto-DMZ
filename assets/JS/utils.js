/**
 * ByteLink - Utilitários globais e dados estáticos
 */
(function () {
  'use strict';

  const ByteLink = {
    // Planos de internet
    plans: [
      {
        id: '300',
        name: '300 MEGA',
        speed: 300,
        unit: 'Mbps',
        price: 79.9,
        popular: false,
        features: ['Fibra Óptica', 'Wi-Fi Grátis', 'Suporte 24h']
      },
      {
        id: '600',
        name: '600 MEGA',
        speed: 600,
        unit: 'Mbps',
        price: 99.9,
        popular: true,
        features: ['Fibra Óptica', 'Wi-Fi 6 Grátis', 'Suporte 24h Prioritário']
      },
      {
        id: '1giga',
        name: '1 GIGA',
        speed: 1000,
        unit: 'Gbps',
        price: 129.9,
        popular: false,
        features: ['Fibra Simétrica', 'Wi-Fi 6 Mesh', 'Suporte VIP 24h']
      }
    ],

    // Bairros do RN com status de cobertura
    neighborhoods: [
      { nome: 'Tirol', cep: '59020', lat: -5.7945, lng: -35.211, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Ponta Negra', cep: '59090', lat: -5.882, lng: -35.17, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Candelária', cep: '59065', lat: -5.855, lng: -35.198, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Alecrim', cep: '59030', lat: -5.798, lng: -35.225, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Lagoa Nova', cep: '59075', lat: -5.835, lng: -35.205, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Capim Macio', cep: '59082', lat: -5.868, lng: -35.192, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Petropolis', cep: '59012', lat: -5.812, lng: -35.238, status: 'expanding', installDays: '15-30 dias' },
      { nome: 'Rocas', cep: '59010', lat: -5.789, lng: -35.248, status: 'expanding', installDays: '15-30 dias' },
      { nome: 'Mãe Luiza', cep: '59014', lat: -5.775, lng: -35.195, status: 'expanding', installDays: '15-30 dias' },
      { nome: 'Santos Reis', cep: '59010', lat: -5.782, lng: -35.255, status: 'expanding', installDays: '15-30 dias' },
      { nome: 'Pajuçara', cep: '59122', lat: -5.952, lng: -35.262, status: 'expanding', installDays: '15-30 dias' },
      { nome: 'Centro Mossoró', cep: '59600', lat: -5.188, lng: -37.344, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Nova Betânia', cep: '59607', lat: -5.205, lng: -37.328, status: 'expanding', installDays: '15-30 dias' },
      { nome: 'Centro Parnamirim', cep: '59140', lat: -5.915, lng: -35.262, status: 'available', installDays: '3-5 dias úteis' },
      { nome: 'Passagem de Areia', cep: '59145', lat: -5.868, lng: -35.278, status: 'unavailable', installDays: null },
      { nome: 'Jardim Planalto', cep: '59155', lat: -5.892, lng: -35.295, status: 'unavailable', installDays: null },
      { nome: 'Zona Norte Natal', cep: '59112', lat: -5.72, lng: -35.28, status: 'unavailable', installDays: null },
      { nome: 'Felipe Camarão', cep: '59072', lat: -5.848, lng: -35.218, status: 'unavailable', installDays: null }
    ],

    cities: [
      'Natal', 'Mossoró', 'Parnamirim', 'São Gonçalo do Amarante',
      'Macaíba', 'Ceará-Mirim', 'Caicó', 'Currais Novos', 'Assu', 'Apodi'
    ],

    testimonials: [
      { name: 'Maria Silva', neighborhood: 'Tirol, Natal', rating: 5, text: 'Internet estável há 2 anos. Nunca tive queda durante home office.' },
      { name: 'João Pedro', neighborhood: 'Ponta Negra', rating: 5, text: 'Instalação rápida e suporte respondeu em minutos no WhatsApp.' },
      { name: 'Ana Costa', neighborhood: 'Mossoró', rating: 5, text: 'Migrei de outro provedor e a diferença de velocidade é absurda.' },
      { name: 'Carlos Mendes', neighborhood: 'Capim Macio', rating: 4, text: 'Plano Ultra entrega o prometido. Recomendo para gamers.' },
      { name: 'Fernanda Lima', neighborhood: 'Parnamirim', rating: 5, text: 'Melhor custo-benefício da região. Equipe muito profissional.' }
    ],

    faq: {
      instalacao: [
        { q: 'Como funciona o processo de instalação?', a: 'Após a contratação, nossa equipe agenda a visita técnica. O técnico instala o cabo de fibra, configura o roteador e realiza teste de velocidade na sua residência.' },
        { q: 'Qual o prazo para instalação após a contratação?', a: 'Em áreas com cobertura plena, a instalação ocorre em 3 a 5 dias úteis. Em zonas em expansão, o prazo pode ser de 15 a 30 dias.' },
        { q: 'Preciso estar em casa durante a instalação?', a: 'Sim, é necessário que um responsável maior de 18 anos acompanhe a visita para autorizar a passagem do cabo e assinar o termo de entrega.' },
        { q: 'Qual equipamento é necessário?', a: 'Apenas tomadas elétricas próximas ao ponto de instalação. Todos os equipamentos de rede são fornecidos pela ByteLink.' },
        { q: 'A ByteLink fornece o roteador?', a: 'Sim. Todos os planos incluem roteador Wi-Fi. Planos Premium e superiores incluem roteador Wi-Fi 6.' }
      ],
      suporte: [
        { q: 'Como entrar em contato com o suporte?', a: 'WhatsApp (84) 9 9999-9999, telefone 0800 777 1234, e-mail suporte@bytelink.com.br ou pela Área do Cliente.' },
        { q: 'Qual o horário de atendimento?', a: 'Segunda a sexta das 8h às 20h, sábado das 8h às 14h. Emergências de conexão são atendidas 24 horas.' },
        { q: 'Minha internet caiu, o que fazer?', a: 'Reinicie o roteador aguardando 30 segundos. Se persistir, abra um chamado na Área do Cliente ou ligue no 0800.' },
        { q: 'Como reiniciar o roteador corretamente?', a: 'Desligue da tomada, aguarde 30 segundos e religue. Aguarde até 3 minutos para as luzes estabilizarem antes de testar.' },
        { q: 'O que fazer em caso de lentidão?', a: 'Teste via cabo Ethernet, verifique dispositivos em download e execute o Speed Test no site. Se a velocidade estiver abaixo de 80% do plano, abra um chamado.' }
      ],
      planos: [
        { q: 'Tem fidelidade nos contratos?', a: 'Planos promocionais possuem fidelidade de 12 meses. Após o período, o contrato é por prazo indeterminado.' },
        { q: 'Posso mudar de plano depois?', a: 'Sim, upgrade pode ser feito a qualquer momento. Downgrade segue regras do contrato após o período de fidelidade.' },
        { q: 'Como funciona a franquia de dados?', a: 'Todos os planos ByteLink são ilimitados, sem franquia de dados ou redução de velocidade.' },
        { q: 'Aceita quais formas de pagamento?', a: 'Boleto, PIX, cartão de crédito e débito automático. Desconto de 5% para pagamento via PIX recorrente.' }
      ],
      garantia: [
        { q: 'Qual a garantia do equipamento?', a: 'Roteador e ONT possuem garantia de 12 meses contra defeitos de fabricação enquanto o contrato estiver ativo.' },
        { q: 'O que fazer se o equipamento for danificado?', a: 'Entre em contato com o suporte. Danos por mau uso podem gerar cobrança; defeitos cobertos são trocados sem custo.' },
        { q: 'A ByteLink garante uptime mínimo?', a: 'Sim, garantimos SLA de 99,9% de disponibilidade da rede, com compensação proporcional em caso de descumprimento prolongado.' }
      ]
    },

    demoUser: {
      cpf: '00000000000',
      password: 'bytelink2026',
      name: 'Cliente Demonstração',
      plan: '600 MEGA',
      planSpeed: 600,
      connectionOnline: true,
      invoiceDue: '2026-06-10',
      invoiceStatus: 'Pendente',
      loyaltyPoints: 1250,
      installationStatus: 'Aguardando',
      tickets: [
        {
          id: 'BL-10482',
          type: 'Suporte Técnico',
          status: 'Em andamento',
          statusKey: 'progress',
          opened: '2026-05-20',
          eta: '2026-05-23',
          progress: 3,
          messages: [
            { from: 'tech', text: 'Olá! Recebemos seu chamado sobre lentidão. Pode reiniciar o roteador?', time: '10:30' },
            { from: 'user', text: 'Reiniciei, mas ainda está lento no quarto.', time: '10:45' },
            { from: 'tech', text: 'Agendamos visita técnica para amanhã entre 14h e 18h.', time: '11:00' }
          ]
        },
        {
          id: 'BL-10301',
          type: 'Comercial',
          status: 'Resolvido',
          statusKey: 'resolved',
          opened: '2026-04-15',
          eta: '2026-04-16',
          progress: 5,
          messages: []
        }
      ],
      invoices: [
        { month: 'Maio/2026', value: 99.9, status: 'Pendente', due: '2026-06-10' },
        { month: 'Abril/2026', value: 99.9, status: 'Pago', due: '2026-05-10' },
        { month: 'Março/2026', value: 99.9, status: 'Pago', due: '2026-04-10' },
        { month: 'Fevereiro/2026', value: 99.9, status: 'Pago', due: '2026-03-10' },
        { month: 'Janeiro/2026', value: 99.9, status: 'Pago', due: '2026-02-10' },
        { month: 'Dezembro/2025', value: 99.9, status: 'Pago', due: '2026-01-10' }
      ],
      pixCode: '00020126580014BR.GOV.BCB.PIX0136123456789012345204000053039865405179.905802BR5925BYTELINK TELECOM LTDA6009NATAL62070503***6304ABCD',
      timeline: [
        { step: 'Contrato assinado', done: true },
        { step: 'Pagamento confirmado', done: true },
        { step: 'Agendamento de visita (15/05/2026 - Carlos Silva)', done: true, active: true },
        { step: 'Instalação do cabo', done: false },
        { step: 'Configuração do equipamento', done: false },
        { step: 'Teste de velocidade e entrega', done: false }
      ]
    },

    officeLocation: { lat: -5.7945, lng: -35.211, address: 'Rua das Telecomunicações, 500 - Tirol, Natal/RN' },

    formatCPF(value) {
      const d = value.replace(/\D/g, '').slice(0, 11);
      return d
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    },

    formatPhone(value) {
      const d = value.replace(/\D/g, '').slice(0, 11);
      if (d.length <= 10) {
        return d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3').trim();
      }
      return d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3').trim();
    },

    validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    validateCPF(cpf) {
      const d = cpf.replace(/\D/g, '');
      return d.length === 11;
    },

    generateProtocol() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const seq = String(Math.floor(Math.random() * 9999)).padStart(4, '0');
      return `#BL-${y}${m}${day}-${seq}`;
    },

    debounce(fn, ms) {
      let t;
      return (...args) => {
        clearTimeout(t);
        t = setTimeout(() => fn(...args), ms);
      };
    },

    toast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const el = document.createElement('div');
      el.className = `toast toast--${type}`;
      el.textContent = message;
      container.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    },

    animateCounter(el, target, duration = 2000) {
      if (!el) return;
      const start = performance.now();
      const from = 0;
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(from + (target - from) * eased).toLocaleString('pt-BR');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },

    initReveal() {
      const els = document.querySelectorAll('.reveal');
      if (!els.length) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('reveal--visible');
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );
      els.forEach((el) => obs.observe(el));
    },

    refreshIcons() {
      if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
      }
    },

    /**
     * Consulta CEP — aceita qualquer CEP brasileiro válido (8 dígitos).
     * Bairros cadastrados têm prioridade; demais regiões retornam cobertura disponível (demo).
     */
    lookupCepCoverage(cepRaw) {
      const cep = String(cepRaw || '').replace(/\D/g, '');
      if (cep.length !== 8) {
        return { valid: false, message: 'Informe um CEP válido com 8 dígitos.' };
      }

      let nb = ByteLink.neighborhoods.find((n) => n.cep && cep.startsWith(n.cep));
      if (!nb) {
        const formatted = `${cep.slice(0, 5)}-${cep.slice(5)}`;
        nb = {
          nome: `Região ${formatted}`,
          cep: cep.slice(0, 5),
          lat: -5.7945,
          lng: -35.211,
          status: 'available',
          installDays: '3-5 dias úteis'
        };
      }

      return {
        valid: true,
        neighborhood: {
          ...nb,
          status: 'available',
          installDays: nb.installDays || '3-5 dias úteis'
        }
      };
    },

    findNeighborhood(query) {
      const digits = String(query || '').replace(/\D/g, '');
      if (digits.length === 8) {
        const lookup = ByteLink.lookupCepCoverage(digits);
        return lookup.valid ? lookup.neighborhood : null;
      }
      if (digits.length >= 5) {
        const byPrefix = ByteLink.neighborhoods.find((n) => n.cep && (digits.startsWith(n.cep) || n.cep.startsWith(digits)));
        if (byPrefix) {
          return { ...byPrefix, status: 'available', installDays: byPrefix.installDays || '3-5 dias úteis' };
        }
      }
      const qText = query.toLowerCase().trim();
      if (!qText) return null;
      const byName = ByteLink.neighborhoods.find((n) => n.nome.toLowerCase().includes(qText));
      if (byName) {
        return { ...byName, status: 'available', installDays: byName.installDays || '3-5 dias úteis' };
      }
      return null;
    },

    getStatusLabel(status) {
      const map = {
        available: { label: 'Cobertura disponível', class: 'coverage-result--available' },
        expanding: { label: 'Em expansão', class: 'coverage-result--expanding' },
        unavailable: { label: 'Sem cobertura', class: 'coverage-result--unavailable' }
      };
      return map[status] || map.unavailable;
    },

    maskCPFInput(input) {
      input.addEventListener('input', () => {
        input.value = ByteLink.formatCPF(input.value);
      });
    },

    maskPhoneInput(input) {
      input.addEventListener('input', () => {
        input.value = ByteLink.formatPhone(input.value);
      });
    }
  };

  window.ByteLink = ByteLink;
})();
