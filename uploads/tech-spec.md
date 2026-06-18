# Technical Specification — Laboratório PD&I de IA Generativa

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.0 | UI framework |
| `react-dom` | ^19.0 | React DOM renderer |
| `three` | ^0.172 | WebGL shader for hero fluid smoke effect |
| `gsap` | ^3.12 | All scroll-driven animations, timelines, tweens |
| `@gsap/react` | ^2.1 | React integration for GSAP (useGSAP hook) |
| `lenis` | ^1.2 | Smooth scroll with inertia |
| `imagesloaded` | ^5.0 | Pre-load carousel case images |
| `lucide-react` | ^0.469 | Modern icons (ShieldCheck, Lock, TrendingUp, Plug, Target, etc.) |
| `tailwindcss` | ^4.0 | Utility-first CSS |
| `@tailwindcss/vite` | ^4.0 | Tailwind Vite integration |
| `typescript` | ^5.7 | Type safety |
| `@types/react` | ^19.0 | React type definitions |
| `@types/react-dom` | ^19.0 | React DOM type definitions |
| `@types/three` | ^0.172 | Three.js type definitions |
| `vite` | ^6.0 | Build tool |
| `@vitejs/plugin-react` | ^4.3 | React Vite plugin |

**GSAP Plugins (all free, bundled with gsap, register before use):**
- ScrollTrigger — scroll-driven animations, scrub, pin
- SplitText — character splitting for potential text reveals

**Dev server:** `vite` (port 3000, host 0.0.0.0)

---

## Component Inventory

### Layout (shared)

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| `Header` | Custom | All sections | Fixed header with scroll-aware background transition (transparent → frosted). Contains logo, nav links, CTA. |
| `Footer` | Custom | Once | Logo, address, social icons, tagline, copyright. |

### Sections (page-specific, used once each)

| Component | Source | Notes |
|-----------|--------|-------|
| `HeroSection` | Custom | WebGL canvas background + content overlay. Contains fluid smoke shader (Three.js), entrance animation timeline. |
| `SobreSection` | Custom | Two-column grid. Label, title, paragraphs, divider, animated statistics counters. |
| `DiferenciaisSection` | Custom | Header + 3×2 card grid. Uses `DiferencialCard`. |
| `CasesSection` | Custom | Header + 3D perspective carousel (desktop) / vertical stack (mobile). Contains carousel logic and `CaseCard`. |
| `GovernancaSection` | Custom | Two-column: text left, 7-item security grid right. |
| `EcossistemaSection` | Custom | Partner logos in 6-column responsive grid. |
| `CTAFinalSection` | Custom | 300vh sticky section with GSAP timeline for 3-block scroll-speed transitions. |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| `BotaoCTA` | Custom | Hero, Header, CTAFinal | Two variants: primary (gradient) and secondary (outline). Accepts icon, text, href, variant props. |
| `BotaoSocial` | Custom | Hero, Footer | Icon + text button for social links. Card-like style with border. |
| `CardDiferencial` | Custom | DiferenciaisSection | Icon container, title, description. Hover effects (border, bg, scale). |
| `CardCase` | Custom | CasesSection | Thumbnail (gradient placeholder), title, description, tag. Hover effects. |
| `FluidSmokeCanvas` | Custom | HeroSection | Three.js WebGL canvas. Fixed position, full viewport. Manages own rAF loop, uniforms, resize. |
| `Carousel3D` | Custom | CasesSection | 3D perspective carousel. Own drag/scroll/wheel input handling. Pauses Lenis on hover. |

### Hooks

| Hook | Purpose |
|------|---------|
| `useLenis` | Access Lenis instance from context for pause/resume (used by Carousel3D) |
| `useScrollReveal` | Generic GSAP ScrollTrigger reveal (opacity + y translate) with configurable params |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Fluid smoke shader | Three.js (raw) | Custom ShaderMaterial with simplex 3D noise GLSL. 3 uniforms: u_time, u_scroll_progr, u_mouse. OrthographicCamera + PlaneGeometry. Own rAF loop. | **High** 🔒 |
| Shader scroll reaction | GSAP ScrollTrigger | ScrollTrigger on body, scrub:true. onUpdate sets u_scroll_progr uniform (0→1). | Medium |
| Shader mouse reaction | Custom | mousemove listener → normalized coords → lerp (0.05) → u_mouse uniform. | Low |
| Hero entrance sequence | GSAP timeline | Single timeline, 6 steps with absolute delays (0, 0.2, 0.4, 0.6, 0.8, 1.0s). opacity + y. | Low |
| Hero title idle glow | GSAP tween | Infinite yoyo tween on text-shadow, 4s, sine.inOut. | Low |
| Global scroll reveal | GSAP + ScrollTrigger | Reusable: ScrollTrigger per element/group, start:"top 85%", stagger 0.08s, opacity 0→1, y 30→0. Extracted to hook. | Low |
| Statistics counter | GSAP tween | gsap.to() with snap on a proxy object, ScrollTrigger-triggered, 1.5s. | Low |
| 3D Perspective Carousel | Custom + rAF | Per-frame: calculate normalized distance from viewport center for each card. Apply rotateY, scale, z, opacity via CSS transform. Lerp on scroll position (0.08). Mouse drag + wheel input. | **High** 🔒 |
| Scroll-speed CTA transitions | GSAP timeline | Single timeline with 3 phases (Fase 1→2→3). Each phase: scale/autoAlpha for title, yPercent/autoAlpha for subtitle. scrub:0.3. Sequenced with delayedCall offsets. | **High** 🔒 |
| Differential card hover | CSS transitions | Pure CSS: border-color, background, scale, box-shadow transitions (0.3s). No JS. | Low |
| Case card hover | CSS transitions | Pure CSS: scale, border-color, box-shadow, brightness. | Low |
| Security item hover | CSS transitions | Pure CSS: background, border, icon color, scale. | Low |
| Partner logo hover | CSS transitions | Pure CSS: background, border, logo color. | Low |
| Header background transition | CSS + ScrollTrigger | ScrollTrigger at 100vh toggles class. CSS transition on background/border (0.3s). | Low |
| Divider scale-in | GSAP + ScrollTrigger | scaleX 0→1, transform-origin left, ScrollTrigger. | Low |

---

## State & Logic

### Fluid Smoke Canvas — Imperative Three.js Lifecycle

The Three.js scene lives entirely outside React's render cycle. Architecture:
- `FluidSmokeCanvas` component creates a container `<div>` via ref.
- `useEffect` initializes renderer, scene, camera, material, mesh. Starts rAF loop.
- All uniform updates happen imperatively in rAF and event callbacks — **no React state** for uniforms.
- Cleanup: dispose geometry, material, renderer. Cancel rAF. Remove listeners.
- Visibility optimization: use IntersectionObserver to pause rAF when canvas not visible (scroll past hero).

### 3D Carousel — Hybrid Input State

The carousel manages continuous position state that must update at 60fps:
- `scrollTarget` and `currentScroll` are stored in refs (not useState) to avoid React re-renders on every frame.
- Drag state (isDragging, startX, dragStartScroll) also in refs.
- The rAF loop reads refs and applies CSS transforms directly to DOM nodes via refs.
- Lenis pause/resume on mouseenter/mouseleave of carousel wrapper.
- Mobile (<768px): carousel not mounted. Falls back to vertical card stack.

### CTA Final — Scroll-Scrubbed Timeline with Sticky Container

- Section has `height: 300vh` to create scroll distance.
- Inner container is `position: sticky; top: 0; height: 100vh`.
- 3 content blocks are absolutely positioned, initially Bloco 1 visible, Bloco 2/3 invisible (autoAlpha:0).
- Single GSAP timeline with scrub:0.3 controls all transitions between blocks.
- Phases are sequenced — the timeline must be built in order with precise offsets to achieve the "speed" effect.

---

## Other Key Decisions

### Raw Three.js (not React Three Fiber)

The design specifies a single full-screen shader with simple OrthographicCamera + PlaneGeometry. R3F would add unnecessary abstraction layers. Raw Three.js gives direct control over the render loop, uniform updates, and disposal — critical for a scroll-driven shader that needs max performance.

### GSAP ScrollTrigger for All Scroll Animations

The page is built around scroll-driven storytelling. All section reveals, the shader scroll reaction, and the CTA speed effect use GSAP ScrollTrigger with consistent `scrub` settings. This avoids mixing animation libraries and ensures smooth, synchronized behavior.

### Lenis as Global Smooth Scroll

Lenis runs at the app root level and integrates with GSAP's ticker. Individual components (carousel) can pause/resume Lenis via context. This is cleaner than per-section scroll jacking.

### CSS-First Hover Effects

All hover effects (cards, buttons, items, logos) use CSS transitions, not JS animations. This keeps hover interactions instant and off the main animation thread.

### Mobile Carousel Fallback

The 3D carousel is computationally expensive and less usable on touch. Below 768px, it is replaced with a static vertical stack of `CardCase` components. Detected via CSS media query (not JS) — the carousel component simply doesn't render on mobile.
