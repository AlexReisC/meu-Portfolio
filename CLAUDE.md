# Portfólio pessoal — Alex Reis Cavalcante

## Objetivo
Site portfólio em português para me apresentar como desenvolvedor de software:
quem sou, o que busco e o que já fiz (trajetória e projetos).

## Stack
- Astro, CSS com variáveis (design tokens), TypeScript onde necessário
- Sem frameworks de UI pesados; JavaScript mínimo no cliente

## Comandos
- `npm run dev` — servidor local
- `npm run build` — build de produção (rodar antes de finalizar qualquer tarefa)

## Direção visual
- Minimalista, elegante, cores neutras (off-white/grafite). NUNCA neon, gradientes
  chamativos ou brilhos.
- Dois temas (claro e escuro) via variáveis CSS, com botão de alternância,
  respeitando prefers-color-scheme e sem "flash" ao carregar.
- Tipografia: no máximo 2 famílias; muito espaço em branco; hierarquia clara.
- Transições suaves (200–400ms, easing suave), respeitando prefers-reduced-motion.
- Responsivo (mobile-first). Acessível (contraste, foco visível, semântica HTML).

## Convenções
- Cores, fontes e espaçamentos só via tokens definidos em um único arquivo CSS.
- Conteúdo (projetos, trajetória) em dados/Markdown, separado dos componentes.
- Componentes pequenos e reutilizáveis; commits pequenos.

## Verificação
Após cada mudança visual: rodar build, abrir no navegador e conferir em
320px, 768px e 1280px, nos dois temas.

## Conteúdo
- Idioma: português. Tom: pessoal e profissional, primeira pessoa, frases curtas.
- Seções (página única): Apresentação (nome, headline, links), Sobre, Formação,
  Projetos, Contato.
- Trajetória: apenas formação (Ciência da Computação na UFCA) e projetos.
- Projetos (somente estes dois):
  - Almossar — https://github.com/AlexReisC/Almossar
  - real-time-chat — https://github.com/AlexReisC/real-time-chat
  Descrever cada um a partir do README do repositório. Não inventar métricas,
  funcionalidades ou tecnologias.
- Links/contato: GitHub, LinkedIn, e-mail e botão "Baixar currículo" (PDF em
  /public). Onde faltar um endereço, usar placeholder claramente marcado (TODO).
- Dados dos projetos e textos ficam em arquivos de conteúdo, não nos componentes.
- Headline: Construo sistemas backend com Java e Spring Boot.
- Subtítulo: Estudante de Ciência da Computação na UFCA, em Juazeiro do Norte (CE).
- Sobre: "Sou Alex, estudante de Ciência da Computação na Universidade Federal do Cariri (UFCA), em Juazeiro do Norte, no Ceará. Me interesso por desenvolvimento backend e trabalho principalmente com Java, Spring Boot e PostgreSQL, usando Docker e testes automatizados no dia a dia dos meus projetos.

Gosto de entender como os sistemas funcionam por dentro e de construir soluções que resolvem problemas reais, como um bot para consultar o cardápio do restaurante universitário e um chat em tempo real com microsserviços. Estou em busca de uma oportunidade como desenvolvedor backend, aberto a vagas presenciais e remotas, e com vontade de aprender com um time e crescer na carreira."
- Texto curto para rodapé ou contato: "Vamos conversar? Me escreva por e-mail ou pelo LinkedIn."
- Links de contato:
  - E-mail: reisc2018@cgmail.com
  - LinkedIn: https://www.linkedin.com/in/alex-reis-cavalcante/
  - GitHub: https://github.com/AlexReisC
