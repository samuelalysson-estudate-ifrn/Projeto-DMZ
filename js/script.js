// ================= ENVIO DE FORMULÁRIO =================
function enviarFormulario(event) {
    event.preventDefault();
    
    const form = event.target;
    const nome = form.querySelector('input[aria-label="Nome"]').value;
    const email = form.querySelector('input[aria-label="Email"]').value;
    const telefone = form.querySelector('input[aria-label="Telefone"]').value;
    const mensagem = form.querySelector('textarea[aria-label="Mensagem"]').value;

    // Simular envio
    const formularioDados = {
        nome: nome,
        email: email,
        telefone: telefone,
        mensagem: mensagem,
        data: new Date().toLocaleString('pt-BR')
    };

    console.log('Formulário enviado:', formularioDados);
    
    alert(`Obrigado ${nome}!\n\nRecebemos sua mensagem. Em breve entraremos em contato via ${email} ou ${telefone}.\n\nMensagem: ${mensagem}`);
    
    form.reset();
}

// ================= VARIÁVEIS GLOBAIS =================
const CEP_COBERTURA = ['01000', '02000', '03000', '04000', '05000', '06000', '07000', '08000', '09000', '10000'];

// ================= FUNÇÕES DE CONTRATAÇÃO =================
function contratar(plano) {
    const planos = {
        '300MB': 'Plano 300 Mega - R$ 79,90/mês',
        '600MB': 'Plano 600 Mega - R$ 99,90/mês',
        '1GIGA': 'Plano 1 Giga - R$ 129,90/mês'
    };

    const mensagem = `Você selecionou: ${planos[plano]}\n\nEntre em contato conosco para finalizar a contratação:\n📱 (11) 3333-4444\n📧 suporte@bytelink.com`;
    
    alert(mensagem);
    console.log(`Contratação iniciada: ${plano}`);
}

// ================= VERIFICAR COBERTURA =================
function verificarCobertura() {
    const cepInput = document.getElementById('cepInput');
    const cep = cepInput.value.trim();
    const resultado = document.getElementById('resultadoCobertura');
    
    // Validar formato do CEP
    if (!cep || cep.length < 5) {
        alert('Por favor, digite um CEP válido.');
        return;
    }

    // Extrair apenas números
    const cepNumeros = cep.replace(/\D/g, '');
    
    if (cepNumeros.length !== 8) {
        alert('CEP deve conter 8 dígitos.');
        return;
    }

    // Simular verificação de cobertura
    const primerosCinco = cepNumeros.substring(0, 5);
    const temCobertura = CEP_COBERTURA.some(cepArea => primerosCinco.startsWith(cepArea.substring(0, 2)));

    resultado.style.display = 'block';
    resultado.classList.remove('sucesso', 'erro');
    
    if (temCobertura) {
        resultado.classList.add('sucesso');
        resultado.querySelector('#mensagemCobertura').textContent = '✓ Parabéns! Sua região tem cobertura! Contrate agora e ganhe 3 meses com 50% de desconto.';
    } else {
        resultado.classList.add('erro');
        resultado.querySelector('#mensagemCobertura').textContent = '✗ Desculpe, sua região ainda não tem cobertura. Deixe seu contato para ser notificado em breve!';
    }

    console.log(`Cobertura verificada para CEP: ${cep}`);
}

// ================= TESTADOR DE VELOCIDADE =================
function abrirTestadorVelocidade(event) {
    event.preventDefault();
    
    const mensagem = `Testador de Velocidade\n\n` +
                    `Você será redirecionado para nosso testador de velocidade profissional.\n\n` +
                    `Clique em OK para continuar.`;
    
    if (confirm(mensagem)) {
        // Aqui você pode redirecionar para um serviço real como Speedtest
        console.log('Abrindo testador de velocidade...');
        alert('Testador de velocidade será aberto em uma nova janela.\n(Integração com serviço real em desenvolvimento)');
    }
}

// ================= SCROLL SUAVE =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ================= VALIDAÇÃO DE CEP EM TEMPO REAL =================
document.addEventListener('DOMContentLoaded', function() {
    const cepInput = document.getElementById('cepInput');
    
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let valor = e.target.value.replace(/\D/g, '');
            
            if (valor.length > 8) {
                valor = valor.substring(0, 8);
            }
            
            if (valor.length <= 5) {
                e.target.value = valor;
            } else {
                e.target.value = valor.substring(0, 5) + '-' + valor.substring(5);
            }
        });

        // Permitir Enter para submeter
        cepInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                verificarCobertura();
            }
        });
    }
});

// ================= ANIMAÇÃO NA ENTRADA DE ELEMENTOS =================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.plano, .beneficio, .depoimento').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ================= ANALYTICS E LOGGING =================
console.log('%c ByteLink - Internet Fibra Óptica', 'color: #8A3DCC; font-size: 16px; font-weight: bold;');
console.log('%c Bem-vindo ao nosso site!', 'color: #0078E7; font-size: 14px;');

// Registrar ações importantes
window.addEventListener('load', function() {
    console.log('Website carregado com sucesso!');
});

// ================= TRATAMENTO DE ERROS =================
window.addEventListener('error', function(event) {
    console.error('Erro detectado:', event.error);
});

// ================= COMPATIBILIDADE =================
if (!window.matchMedia) {
    console.warn('Media queries não suportadas neste navegador');
}
