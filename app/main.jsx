// main.jsx — App shell, theme/tweaks wiring, reveal observer, render.
const { useState, useEffect, useRef, useMemo } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#59e2ea",
  "heroBg": "fluido",
  "brightness": 1.0,
  "motion": "completo"
} /*EDITMODE-END*/;

const PURPLE = '#1f9bb8';

function GradientBackdrop({ accent, animated }) {
  // CSS fallback for the hero background when the shader is off.
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, background: '#050508', overflow: 'hidden' }}>
      <div className={animated ? 'grad-drift' : ''} style={{
        position: 'absolute', inset: '-20%',
        background: `radial-gradient(50% 55% at 32% 30%, ${hexAlpha(accent, 0.5)} 0%, transparent 60%),
                     radial-gradient(45% 50% at 72% 60%, ${hexAlpha(PURPLE, 0.42)} 0%, transparent 62%),
                     radial-gradient(60% 60% at 50% 88%, ${hexAlpha('#0e5e78', 0.34)} 0%, transparent 70%)`,
        filter: 'blur(40px)'
      }}></div>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 90% at 50% 40%, transparent 40%, #050508 92%)' }}></div>
    </div>);

}

function hexAlpha(hex, a) {
  const h = hex.replace('#', '');
  const f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(f, 16);
  return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${a})`;
}

// Honour the OS "reduce motion" setting for the very first paint.
const PREFERS_REDUCED = typeof window !== 'undefined' &&
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (PREFERS_REDUCED && TWEAK_DEFAULTS.motion === 'completo') TWEAK_DEFAULTS.motion = 'minimo';

// Owns the scroll-driven fluid-on/off state in isolation, so scrolling never
// re-renders the rest of the page (which would clobber lucide's icon SVGs).
function HeroBackground({ heroBg, brightness, motion, accent }) {
  const [fluidActive, setFluidActive] = useState(true);
  useEffect(() => {
    if (heroBg !== 'fluido') return;
    const dif = document.getElementById('diferenciais');
    if (!dif) return;
    let ticking = false;
    const update = () => { ticking = false; setFluidActive(dif.getBoundingClientRect().bottom > -300); };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [heroBg]);

  if (heroBg === 'fluido') {
    return <FluidBackground active={fluidActive} brightness={brightness} frozen={motion === 'minimo'} accent={accent} purple={PURPLE} />;
  }
  return <GradientBackdrop accent={accent} animated={heroBg === 'gradiente' && motion !== 'minimo'} />;
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // sync accent into CSS vars so .gradient-cta + classes follow the tweak
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-blue', t.accent);
    document.documentElement.style.setProperty('--accent-purple', PURPLE);
  }, [t.accent]);

  // Some environments (sandboxed preview iframes, certain embeds) freeze CSS
  // transitions, which would trap .reveal elements at opacity:0 forever. Probe a real
  // revealing element early: a normal 0.7s ease is well past 0.5 opacity by 300ms, so
  // if it's still near zero the transition is frozen — snap everything visible at once.
  useEffect(() => {
    let done = false;
    const snapIfFrozen = () => {
      if (done) return;
      const sample = document.querySelector('.reveal.is-in');
      if (sample && parseFloat(getComputedStyle(sample).opacity) < 0.15) {
        document.body.classList.add('reveal-instant');
      }
      done = true;
    };
    const id = setTimeout(snapIfFrozen, 300);
    return () => clearTimeout(id);
  }, []);

  // motion mode → body class + reveal behaviour
  useEffect(() => {
    document.body.classList.remove('motion-completo', 'motion-sutil', 'motion-minimo');
    document.body.classList.add('motion-' + t.motion);
  }, [t.motion]);

  // reveal-on-scroll (position-based — IntersectionObserver is unreliable in-preview).
  // rAF-throttled, and self-detaches once every element has revealed.
  useEffect(() => {
    let pending = Array.from(document.querySelectorAll('.reveal:not(.is-in)'));
    if (t.motion === 'minimo') { pending.forEach((e) => e.classList.add('is-in')); return; }
    let ticking = false, raf = 0, detach = null;
    const reveal = () => {
      ticking = false;
      const vh = window.innerHeight;
      pending = pending.filter((e) => {
        if (e.getBoundingClientRect().top < vh * 0.92) { e.classList.add('is-in'); return false; }
        return true;
      });
      if (!pending.length && detach) detach();
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(reveal); } };
    detach = () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    reveal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return detach;
  }, [t.motion]);

  // pause shader when scrolled past the fluid sections — handled inside HeroBackground

  // Convert lucide placeholders to <svg>. Runs on mount + whenever tweaks change
  // (App no longer re-renders on scroll, so this won't fight the scroll loop).
  // Retry a few times in case the CDN script loads late.
  useEffect(() => {
    let tries = 0;
    const run = () => {
      if (window.lucide && document.querySelector('[data-lucide]')) window.lucide.createIcons();
      if (++tries < 5 && document.querySelector('[data-lucide]')) setTimeout(run, 120);
    };
    run();
  });

  const theme = useMemo(() => ({ a: t.accent, p: PURPLE }), [t.accent]);

  return (
    <LabTheme.Provider value={theme}>
      <HeroBackground heroBg={t.heroBg} brightness={t.brightness} motion={t.motion} accent={t.accent} />

      <Header />
      <main style={{ position: 'relative' }}>
        <Hero />
        <PrimeiroPD />
        <Diferenciais />
        <LeiDoBem />
        <Processo />
        <Equipe />
        <CTAFinal />
      </main>
      <Footer />

      <TweaksPanel>
        <TweakSection label="Aparência" />
        <TweakColor label="Cor de destaque" value={t.accent}
        options={['#59e2ea', '#3fd0e0', '#22b8d4', '#2dd4bf', '#4a9eff']}
        onChange={(v) => setTweak('accent', v)} />
        <TweakSection label="Fundo do herói" />
        <TweakRadio label="Estilo" value={t.heroBg}
        options={['fluido', 'gradiente', 'estatico']}
        onChange={(v) => setTweak('heroBg', v)} />
        {t.heroBg === 'fluido' &&
        <TweakSlider label="Brilho do fundo" value={t.brightness} min={0.4} max={1.5} step={0.05}
        onChange={(v) => setTweak('brightness', v)} />
        }
        <TweakSection label="Movimento" />
        <TweakRadio label="Intensidade" value={t.motion}
        options={['completo', 'sutil', 'minimo']}
        onChange={(v) => setTweak('motion', v)} />
      </TweaksPanel>
    </LabTheme.Provider>);

}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);