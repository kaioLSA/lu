# Luciana Reis Organizer — Site institucional

Site profissional, premium e otimizado para **Luciana Reis**, Personal Organizer e Designer de
Interiores especialista em organização residencial. Reconstrução moderna do site
[lucianareisorganizer.com](https://lucianareisorganizer.com), preservando a paleta da marca
(dourado champagne + grafite) com uma tipografia inspirada no Claude/Anthropic e elevando a
experiência com um design sofisticado, animações fluidas e foco em conversão.

## ✨ Destaques

- **Stack moderna:** React 18 + TypeScript + Vite.
- **Animações:** GSAP + ScrollTrigger com `scrub` (progressivas, reversíveis e suaves), respeitando
  `prefers-reduced-motion`.
- **100% responsivo**, com abordagem _mobile-first_ e excelente experiência em desktop.
- **SEO técnico:** meta tags dinâmicas, Open Graph, Twitter Card e dados estruturados Schema.org
  (`LocalBusiness` + `FAQPage`) via `react-helmet-async`.
- **Performance:** lazy loading de imagens, `aspect-ratio` para evitar _layout shift_, _code
  splitting_ do GSAP, animações apenas com `transform`/`opacity`.
- **Acessibilidade:** navegação por teclado, _skip link_, tags semânticas, ARIA, foco visível e
  alto contraste.
- **Integração com WhatsApp** em toda a jornada (header, hero, cards, FAQ, CTA, formulário e botão
  flutuante), com mensagens pré-preenchidas por contexto.

## 🎨 Identidade da marca (extraída do site original)

| Token              | Valor       | Uso                          |
| ------------------ | ----------- | ---------------------------- |
| Dourado champagne  | `#B2A282`   | Cor primária / destaques     |
| Dourado claro      | `#C9B68F`   | Gradientes e acentos         |
| Grafite            | `#2D2F32`   | Títulos / seções escuras     |
| Grafite suave      | `#3B3E43`   | Superfícies escuras          |
| Marfim / Areia     | `#FAF8F4` / `#F1ECE3` | Fundos claros      |

- **Display:** Newsreader (serifada editorial, estilo Tiempos — sistema Claude/Anthropic)
- **Texto / UI / Rótulos:** Hanken Grotesk (grotesca limpa, estilo Styrene)

> As fontes originais do Claude/Anthropic (Styrene + Tiempos/Copernicus) são proprietárias;
> Newsreader e Hanken Grotesk são os equivalentes livres mais próximos.

> A logo oficial, as fotografias institucionais e os avatares de depoimentos foram reaproveitados
> diretamente do site original e estão em `src/assets/images`.

## 🚀 Instalação e execução

Pré-requisitos: **Node.js 18+** e **npm**.

```bash
# 1. Instalar dependências
npm install

# 2. Ambiente de desenvolvimento (http://localhost:5173)
npm run dev

# 3. Build de produção (gera /dist)
npm run build

# 4. Pré-visualizar o build
npm run preview
```

Scripts adicionais:

```bash
npm run lint          # ESLint
npm run format        # Prettier (escreve)
npm run format:check  # Prettier (verifica)
```

## 📦 Dependências

**Runtime**

- `react`, `react-dom` — UI
- `gsap`, `@gsap/react` — animações e ScrollTrigger (hook `useGSAP`)
- `react-helmet-async` — meta tags dinâmicas / SEO

**Desenvolvimento**

- `vite`, `@vitejs/plugin-react` — bundler e HMR
- `typescript`, `@types/*` — tipagem
- `eslint` (+ plugins) e `prettier` — qualidade e padronização

## 🗂️ Estrutura do projeto

```
src/
├── assets/images/        # Logo, fotos institucionais, galeria e avatares
├── components/
│   ├── animations/       # Reveal, AnimatedText, Parallax (GSAP)
│   ├── common/           # Button, Container, Section, Icon, LazyImage, Seo...
│   ├── layout/           # Header, Footer, WhatsAppFloat
│   └── sections/         # Hero, About, Services, Benefits, Process,
│                         # Gallery, Testimonials, Faq, Cta, Contact
├── data/                 # Conteúdo desacoplado (serviços, FAQ, depoimentos...)
├── hooks/                # useScrolled, useMediaQuery, useLockBodyScroll...
├── pages/                # HomePage
├── services/             # whatsapp.ts (geração de links wa.me)
├── styles/               # variables.css (design tokens), reset.css, global.css
├── types/                # Tipagens compartilhadas
├── utils/                # gsap.ts (registro de plugins), seo.ts, cn.ts
├── App.tsx
└── main.tsx
```

### Princípios de arquitetura

- **Separação lógica / apresentação / dados:** todo o conteúdo textual vive em `src/data`.
- **Componentes desacoplados e reutilizáveis** com tipagem completa em TypeScript.
- **Design tokens centralizados** em `styles/variables.css` (CSS custom properties) + **CSS Modules**
  por componente.
- **Animações reutilizáveis** encapsuladas em `components/animations`, todas com cleanup automático
  via `useGSAP` e fallback de movimento reduzido.

## 🎬 Sobre as animações

- Configuração central em `src/utils/gsap.ts` (registro de `ScrollTrigger` e `useGSAP`).
- `<Reveal>` — revela elementos no scroll (entrada e saída suaves).
- `<AnimatedText>` — entrada tipográfica progressiva, palavra a palavra.
- `<Parallax>` — parallax discreto com `transform` ligado ao `scrub`.
- A linha de progresso do **Processo** e os _glows_ da **CTA** usam `scrub` para sincronizar com o
  scroll, avançando ao descer e retrocedendo ao subir.

## 🔧 Personalização rápida

- **Dados de contato / marca:** `src/data/site.ts` (WhatsApp, Instagram, e-mail, cidade...).
- **Serviços, depoimentos, FAQ, galeria, processo:** arquivos correspondentes em `src/data/`.
- **Cores e tipografia:** `src/styles/variables.css`.
- **Imagens:** `src/assets/images/` (substitua mantendo os nomes ou ajuste os imports nos `data/`).

## 📈 SEO

- `index.html` traz meta base, fontes com `display=swap` e `preconnect`.
- `src/components/common/Seo/Seo.tsx` injeta título, descrição, canonical, Open Graph, Twitter Card
  e JSON-LD (Schema.org).
- `public/robots.txt` e `public/og-image.jpg` incluídos.

---

Desenvolvido com cuidado para transmitir uma experiência **premium, moderna e acolhedora**.
