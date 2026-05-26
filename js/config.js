// ================= CONFIGURAÇÕES DE CONTATO =================
// Edite este arquivo para atualizar informações de contato em todo o site

const CONFIG = {
    empresa: {
        nome: 'ByteLink',
        slogan: 'Conectando você ao futuro com a velocidade da luz!',
        descricao: 'Internet fibra óptica de ultra velocidade'
    },
    
    contato: {
        telefone: '+55 (11) 3333-4444',
        telefoneSemFormatacao: '+551133334444',
        email: 'suporte@bytelink.com',
        endereco: 'Av. Principal, 1000 - São Paulo, SP',
        cep: '01000-000'
    },
    
    horarioAtendimento: {
        dias_semana: '8h às 20h',
        sabado: '8h às 20h',
        domingo: '10h às 18h'
    },
    
    redesSociais: {
        facebook: 'https://facebook.com/bytelink',
        instagram: 'https://instagram.com/bytelink',
        twitter: 'https://twitter.com/bytelink',
        linkedin: 'https://linkedin.com/company/bytelink',
        whatsapp: 'https://wa.me/551133334444'
    },
    
    planos: [
        {
            nome: '300 MEGA',
            preco: 79.90,
            velocidade: '300 Mbps',
            tipo: 'Iniciante',
            features: [
                'Fibra óptica 100%',
                'Wi-Fi 5 GHz grátis',
                'Suporte 24/7',
                'Instalação grátis',
                'Sem taxa de cancelamento'
            ],
            destaque: false
        },
        {
            nome: '600 MEGA',
            preco: 99.90,
            velocidade: '600 Mbps',
            tipo: 'Mais Popular',
            features: [
                'Fibra óptica 100%',
                'Wi-Fi 5 GHz grátis',
                'Suporte 24/7 prioritário',
                'Instalação grátis',
                'Sem taxa de cancelamento'
            ],
            destaque: true
        },
        {
            nome: '1 GIGA',
            preco: 129.90,
            velocidade: '1 Gbps',
            tipo: 'Premium',
            features: [
                'Fibra óptica 100%',
                'Wi-Fi 6 grátis',
                'Suporte 24/7 VIP',
                'Instalação grátis',
                'Sem taxa de cancelamento'
            ],
            destaque: false
        }
    ],
    
    cores: {
        primary: '#0078E7',
        secondary: '#8A3DCC',
        dark: '#13162b',
        darker: '#0b0f2a',
        light: '#f4f6fb',
        textDark: '#333',
        textLight: '#ccc',
        white: '#fff'
    },
    
    seo: {
        title: 'ByteLink - Internet Fibra Óptica de Ultra Velocidade',
        description: 'ByteLink - Internet fibra óptica ultra rápida com velocidade até 1 GIGA. Cobertura em toda região, suporte 24h e instalação rápida.',
        keywords: 'internet fibra, provedor internet, banda larga, conexão rápida',
        author: 'ByteLink'
    },
    
    cobertura: {
        areas: ['01000', '02000', '03000', '04000', '05000', '06000', '07000', '08000', '09000', '10000'],
        mensagemCobertura: 'Sua região tem cobertura! Contrate agora e ganhe 3 meses com 50% de desconto.',
        mensagemSemCobertura: 'Desculpe, sua região ainda não tem cobertura. Deixe seu contato para ser notificado em breve!'
    }
};

// Exportar para uso em módulos (se necessário)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
