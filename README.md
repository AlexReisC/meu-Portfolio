# Portfólio — Alex Reis Cavalcante

Site portfólio pessoal em **HTML, CSS e JavaScript vanilla** (sem frameworks, sem build step).

## 📁 Estrutura

```text
/
├── index.html              # Página única (single-page)
├── CLAUDE.md               # Diretrizes do projeto
├── public/
│   ├── alex_reis_dev_cv.pdf   # Currículo para download
│   ├── favicon.svg / .ico
│   ├── apple-touch-icon.png
│   └── site.webmanifest
├── assets/
│   ├── css/
│   │   ├── tokens.css       # Design tokens (cores, tipografia, espaçamento, transições)
│   │   ├── reset.css        # CSS reset moderno
│   │   ├── components.css   # Botões, cards, tags, links
│   │   ├── layout.css       # Container, grid, sections, header, footer
│   │   └── animations.css   # Fade-in-up, stagger, hover
│   └── js/
│       ├── theme.js         # Tema claro/escuro, persistência, header scroll
│       ├── animations.js    # IntersectionObserver para animações de scroll
│       └── main.js          # Carrega /data/, renderiza projetos e textos
└── data/
    ├── projects.json        # Dados dos projetos
    └── texts.json           # Textos (sobre, contato)
```

## 🚀 Como rodar

Não precisa instalar dependências. Qualquer servidor estático serve:

```bash
# Python 3
python3 -m http.server 8080

# Node.js
npx serve

# PHP
php -S localhost:8080
```

Abra: **http://localhost:8080**

> Também funciona abrindo `index.html` diretamente no navegador (alguns recursos como fetch de `/data/` podem exigir servidor local por CORS).

## ✨ Funcionalidades

- **Tema claro/escuro** — Persiste no `localStorage`, respeita `prefers-color-scheme`, sem flash ao carregar
- **Responsivo (mobile-first)** — Breakpoints: 640px, 768px, 1024px, 1280px
- **Acessível** — Foco visível, semântica HTML, ARIA labels, `prefers-reduced-motion`
- **Animações** — Fade-in-up com stagger via `IntersectionObserver`
- **Dados separados** — Projetos e textos em `/data/*.json`, carregados via `fetch()`
- **Design tokens** — Cores, tipografia, espaçamento, transições centralizados em `tokens.css`

## 🎨 Personalização

| Onde | O quê |
|------|-------|
| `assets/css/tokens.css` | Cores, fontes, espaçamentos, raios, transições |
| `data/projects.json` | Projetos (título, descrição, tech stack, GitHub, highlights) |
| `data/texts.json` | Textos "Sobre" e "Contato" |
| `public/alex_reis_dev_cv.pdf` | Substitua pelo seu currículo |
