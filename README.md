# BytrLink — Site Corporativo ISP

Site institucional single-page application (SPA) para a operadora de internet **BytrLink**, desenvolvido em HTML, CSS e JavaScript vanilla, com identidade visual oficial (manual de marca) e foco no Rio Grande do Norte.

**Slogan:** *Conectando você ao futuro com a velocidade da luz*

### Identidade visual

| Elemento | Valor |
|----------|--------|
| Azul primário | `#0078E7` |
| Roxo secundário | `#8A3DCC` |
| Cinza claro | `#E1E1E6` |
| Cinza escuro | `#333A45` |
| Títulos | Poppins Bold |
| Corpo | Open Sans Regular |
| Logo | `assets/img/logo-bytelink.png` |

## Tecnologias

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estrutura semântica e acessibilidade (ARIA) |
| CSS3 | Design system, glassmorphism, responsividade |
| JavaScript (ES6+) | Router SPA, formulários, speed test |
| [Leaflet.js](https://leafletjs.com/) | Mapas de cobertura e localização |
| [Lucide Icons](https://lucide.dev/) | Ícones via CDN |
| [Google Fonts](https://fonts.google.com/) | Syne (display) + DM Sans (corpo) |
| Cloudflare Speed API | Teste real de download/upload/ping |

## Estrutura de pastas

```
bytelink/
├── index.html              # Shell SPA (navbar, footer, router)
├── README.md
├── assets/
│   ├── css/
│   │   ├── main.css        # Variáveis, reset, tipografia
│   │   ├── components.css  # UI: cards, forms, navbar, modais
│   │   ├── animations.css  # Keyframes e reveals
│   │   └── responsive.css  # Breakpoints 480/768/1024/1280
│   ├── js/
│   │   ├── app.js          # Router hash + init por página
│   │   ├── utils.js        # Dados estáticos e helpers
│   │   ├── coverage.js     # Mapa e consulta de bairros
│   │   ├── speedtest.js    # API Cloudflare + histórico
│   │   └── auth.js         # Login demo + painel cliente
│   └── img/                # Logos e imagens (placeholder)
└── pages/
    ├── home.html
    ├── plans.html
    ├── coverage.html
    ├── speedtest.html
    ├── faq.html
    ├── contact.html
    └── client-area.html
```

## Como rodar localmente

É necessário um servidor HTTP (o router usa `fetch` para carregar as páginas parciais).

### Opção 1 — Python

```bash
cd bytelink
python -m http.server 8080
```

Acesse: http://localhost:8080

### Opção 2 — Node (serve)

```bash
npx serve bytelink -p 8080
```

### Opção 3 — VS Code Live Server

Abra a pasta `bytelink` e use a extensão **Live Server** no `index.html`.

## Rotas (hash)

| Hash | Página |
|------|--------|
| `#home` | Início (hero, planos, depoimentos) |
| `#plans` | Tabela comparativa de planos |
| `#coverage` | Mapa Leaflet + consulta por bairro |
| `#speedtest` | Teste de velocidade |
| `#faq` | Perguntas frequentes |
| `#contact` | Formulário e canais |
| `#client-area` | Login e painel do cliente |

## Speed Test — Configuração da API

O teste usa a API pública da **Cloudflare**:

- Ping: `https://speed.cloudflare.com/cdn-cgi/trace`
- Download: `GET https://speed.cloudflare.com/__down?bytes=25000000`
- Upload: `POST https://speed.cloudflare.com/__up`

**Limitações:** requer conexão com a internet e que o navegador permita requisições CORS para `speed.cloudflare.com`. Em ambientes offline ou com bloqueio corporativo, o teste pode falhar — a interface exibe mensagem de erro.

A API **Fast.com (Netflix)** não é usada como primária devido a restrições de CORS no browser.

Histórico dos últimos 5 testes: `localStorage` chave `bytelink_speed_history`.

## Área do cliente (demo)

| Campo | Valor |
|-------|-------|
| CPF | `000.000.000-00` |
| Senha | `bytelink2024` |

Sessão simulada em `localStorage` (`bytelink_session`).

## Personalizar dados

Edite [`assets/js/utils.js`](assets/js/utils.js):

- **`ByteLink.plans`** — planos e preços
- **`ByteLink.neighborhoods`** — bairros, CEP, coordenadas, status (`available` | `expanding` | `unavailable`)
- **`ByteLink.cities`** — cidades do select de contato
- **`ByteLink.faq`** — perguntas por categoria
- **`ByteLink.demoUser`** — dados do painel demo

## Integração com backend real (sugestão)

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/api/auth/login` | POST | CPF + senha → JWT |
| `/api/auth/refresh` | POST | Renovar token |
| `/api/coverage?bairro=` | GET | Status de cobertura |
| `/api/coverage/waitlist` | POST | Lista de espera |
| `/api/contact` | POST | Formulário de contato |
| `/api/tickets` | GET/POST | Chamados do cliente |
| `/api/invoices` | GET | Faturas e 2ª via |
| `/api/speedtest/log` | POST | Registrar testes (opcional) |

Substitua as funções em `auth.js`, `coverage.js` e o submit em `ContactInit` por chamadas `fetch` autenticadas.

## Identidade visual

- **Azul elétrico:** `#0066FF`
- **Ciano:** `#00C6FF`
- **Fundo escuro:** `#1A1A2E` / `#0f0f1a`
- **Fontes:** Poppins + Open Sans
- **Landing:** hero com foguete, 3 planos (300/600/1 GIGA), avaliações + formulário, CEP, galeria, FAQ, chat flutuante

## Acessibilidade

- Link "Pular para o conteúdo"
- Labels e `aria-*` em componentes interativos
- Foco visível (`:focus-visible`)
- Contraste alinhado a WCAG AA em textos principais

## Créditos e licença

- Mapas © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Ícones © [Lucide](https://lucide.dev/) (ISC)
- Speed test © [Cloudflare](https://www.cloudflare.com/)
- Fontes © Google Fonts

Projeto educacional / demonstrativo — licença **MIT**.

---

**ByteLink Telecomunicações** — CNPJ fictício: 12.345.678/0001-90  
Natal/RN — WhatsApp: (84) 9 9999-9999
