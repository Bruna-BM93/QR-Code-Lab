// sections.jsx — Header, all page sections, and Footer.
// Faithful recreation of the Laboratório PD&I de IA Generativa landing page.
const { useContext, useEffect, useRef } = React;

// Theme context lets the accent colour be driven by Tweaks.
const LabTheme = window.LabTheme || React.createContext({ a: '#4a9eff', p: '#9d72ff' });
window.LabTheme = LabTheme;

// hex + alpha → rgba()
function hexA(hex, alpha) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

// Lucide icon as a React element (replaced with <svg> by lucide.createIcons()).
// lucide dropped brand/social icons — render these inline.
const BRAND_SVGS = {
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>',
  youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"></path><path d="m10 15 5-3-5-3z"></path>',
};

const Icon = React.memo(function Icon({ name, size = 18, color, strokeWidth = 2, style, className }) {
  const wrap = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 0, color: color || 'currentColor', ...style };
  if (BRAND_SVGS[name]) {
    return (
      <span className={className} style={wrap}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: BRAND_SVGS[name] }}></svg>
      </span>
    );
  }
  return (
    <span className={className} style={wrap}>
      <i data-lucide={name} width={size} height={size}></i>
    </span>
  );
});

// small reveal helper: className + staggered transition-delay
function rev(i = 0, extra = '') {
  return { className: ('reveal ' + extra).trim(), style: { transitionDelay: (i * 0.08).toFixed(2) + 's' } };
}

const WHATSAPP = 'https://wa.me/5547996651054';
const TEAL = '#59e2ea';

// Optional embedded-asset map (data URIs). Present only in the self-contained
// deploy build; in the editor it's undefined and we fall back to relative paths.
function asset(key, fallback) {
  return (typeof window !== 'undefined' && window.LAB_ASSETS && window.LAB_ASSETS[key]) || fallback;
}

// Brand wordmark — "Lab. PD&I" over "IA Generativa" (teal), matching the logo.
function Wordmark({ size = 15, gap = 0, row = false }) {
  return (
    <span style={{ display: 'flex', flexDirection: row ? 'row' : 'column', alignItems: row ? 'baseline' : 'flex-start', gap: row ? 7 : gap, lineHeight: 1.05, letterSpacing: '-0.01em' }}>
      <span style={{ color: '#fff', fontWeight: 800, fontSize: size }}>Lab. PD&amp;I</span>
      <span style={{ color: TEAL, fontWeight: 800, fontSize: size }}>IA Generativa</span>
    </span>
  );
}

/* ───────────────────────── Header ───────────────────────── */
const navLinks = [
  { label: 'Diferenciais', targetId: 'diferenciais' },
  { label: 'Lei do Bem', targetId: 'lei-do-bem' },
  { label: 'Processo', targetId: 'processo' },
  { label: 'Equipe', targetId: 'equipe' },
  { label: 'Contato', targetId: 'contato' },
];

function AtomMark({ size = 16, stroke = '#fff', core = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2" fill={core}></circle>
      <ellipse cx="12" cy="12" rx="8" ry="3" stroke={stroke} strokeWidth="1.2" fill="none" transform="rotate(0 12 12)"></ellipse>
      <ellipse cx="12" cy="12" rx="8" ry="3" stroke={stroke} strokeWidth="1.2" fill="none" transform="rotate(60 12 12)"></ellipse>
      <ellipse cx="12" cy="12" rx="8" ry="3" stroke={stroke} strokeWidth="1.2" fill="none" transform="rotate(120 12 12)"></ellipse>
    </svg>
  );
}

function Header() {
  const T = useContext(LabTheme);
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, height: 64, padding: '0 5vw',
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(5, 5, 8, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', maxWidth: 1200, margin: '0 auto' }}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Wordmark size={14} />
        </button>

        <nav className="hide-md" style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {navLinks.map((l) => (
            <button key={l.targetId} className="nav-link" onClick={() => go(l.targetId)}
              style={{ position: 'relative', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', transition: 'color 0.2s' }}>
              {l.label}
              <span className="nav-underline" style={{ position: 'absolute', bottom: -2, left: 0, height: 1.5, width: 0, background: T.a, transition: 'width 0.25s ease' }}></span>
            </button>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="gradient-cta"
            style={{ color: '#fff', fontWeight: 600, fontSize: 12, padding: '8px 20px', borderRadius: 6 }}>
            Falar com Especialista
          </a>
          <button className="show-md" onClick={() => setOpen(!open)} style={{ color: 'rgba(255,255,255,0.6)', padding: 4, display: 'none' }}>
            <Icon name={open ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {open && (
        <div className="show-md" style={{ position: 'absolute', top: '100%', left: 0, right: 0, borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '16px 5vw', display: 'flex', flexDirection: 'column', gap: 4, background: 'rgba(5,5,8,0.96)', backdropFilter: 'blur(12px)' }}>
          {navLinks.map((l) => (
            <button key={l.targetId} onClick={() => go(l.targetId)} style={{ textAlign: 'left', fontSize: 15, fontWeight: 500, color: 'rgba(255,255,255,0.7)', padding: '10px 0' }}>{l.label}</button>
          ))}
        </div>
      )}
    </header>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  const T = useContext(LabTheme);
  const trust = [
    { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', label: 'Governança de IA' },
    { d: 'rect', label: 'Segurança de Dados' },
    { d: 'M22 12 18 12 15 21 9 3 6 12 2 12', label: 'Escalável' },
  ];
  return (
    <section id="hero" className="h-screen-d" style={{ position: 'relative', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', minHeight: 560, height: '100vh' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 6, background: 'linear-gradient(180deg, rgba(5,5,8,0.4) 0%, rgba(5,5,8,0.6) 50%, rgba(5,5,8,0.9) 100%)' }}></div>

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 24px', maxWidth: 950, margin: '0 auto' }}>
        <div {...rev(0)}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 999, marginBottom: 32, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(6px)' }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: T.a }} className="pulse-dot"></span>
            <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>1° do Brasil</span>
          </div>
        </div>

        <h1 {...rev(1)} style={{ color: '#fff', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: 24, fontSize: 'clamp(36px, 6vw, 68px)', textWrap: 'balance' }}>
          IA Generativa que gera resultado para o seu negócio
        </h1>

        <p {...rev(2)} style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 400, lineHeight: 1.7, marginBottom: 40, maxWidth: 600, fontSize: 'clamp(17px, 1.3vw, 20px)', textWrap: 'pretty' }}>
          Soluções personalizadas de Inteligência Artificial para aumentar produtividade, reduzir custos e escalar operações com segurança.
        </p>

        <div {...rev(3)} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 32 }}>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="gradient-cta cta-lift" style={{ color: '#fff', fontWeight: 600, fontSize: 15, padding: '16px 32px', borderRadius: 10, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Icon name="message-circle" size={18} /> Falar com Especialista
          </a>
          <button onClick={() => document.getElementById('processo')?.scrollIntoView({ behavior: 'smooth' })} className="cta-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 32px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontWeight: 600, fontSize: 15, transition: 'all 0.3s' }}>
            Ver Cases de Sucesso <Icon name="arrow-right" size={18} />
          </button>
        </div>

        <div {...rev(4)} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 24, color: 'rgba(255,255,255,0.4)', fontSize: 12, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {trust.map((t) => (
            <span key={t.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.a} strokeWidth="2">
                {t.d === 'rect'
                  ? (<g><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></g>)
                  : (<path d={t.d} fill={t.d.startsWith('M12 22') ? 'none' : 'none'}></path>)}
              </svg>
              {t.label}
            </span>
          ))}
        </div>
      </div>

      <div className="scroll-hint" style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.15em' }}>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" style={{ opacity: 0.3 }}><path d="M12 5v14M5 12l7 7 7-7"></path></svg>
      </div>
    </section>
  );
}

/* ─────────────────────── Primeiro PD&I ─────────────────────── */
function PrimeiroPD() {
  const T = useContext(LabTheme);
  const pillars = [
    { icon: 'flask-conical', title: 'Pesquisa', desc: 'Investigação contínua das fronteiras da IA aplicada a negócios.' },
    { icon: 'microscope', title: 'Desenvolvimento', desc: 'Criação de soluções sob medida para cada operação.' },
    { icon: 'award', title: 'Inovação', desc: 'Transformação real de processos com tecnologia de ponta.' },
  ];
  return (
    <section id="primeiro-pd" style={{ position: 'relative', background: '#050508', zIndex: 2, padding: '8vh 5vw' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <div {...rev(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 999, marginBottom: 24, border: `1px solid ${hexA(T.p, 0.2)}`, background: hexA(T.p, 0.05) }}>
          <Icon name="award" size={14} color={T.p} />
          <span style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.p }}>Referência Nacional</span>
        </div>
        <h2 {...rev(1)} style={{ color: '#fff', fontWeight: 800, marginBottom: 16, lineHeight: 1.08, fontSize: 'clamp(28px, 4vw, 48px)', textWrap: 'balance' }}>
          O primeiro Laboratório de Pesquisa, Desenvolvimento e Inovação em IA Generativa do Brasil
        </h2>
        <p {...rev(2)} style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, maxWidth: 600, margin: '0 auto 32px', lineHeight: 1.7 }}>
          Não somos apenas uma consultoria de IA. Somos um laboratório de PD&I oficial, conectado ao ecossistema de inovação de Santa Catarina e reconhecido por instituições como Fundação Fritz Müller, Blusoft, FURB e Centro de Inovação Blumenau.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
          {pillars.map((p, i) => (
            <div key={p.title} {...rev(i + 3)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: 20, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ width: 48, height: 48, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: hexA(T.p, 0.1), border: `1px solid ${hexA(T.p, 0.25)}` }}>
                <Icon name={p.icon} size={22} color={T.p} />
              </div>
              <h3 style={{ color: '#fff', fontWeight: 600, fontSize: 15 }}>{p.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, lineHeight: 1.6 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Diferenciais ─────────────────────── */
function Diferenciais() {
  const T = useContext(LabTheme);
  const items = [
    { icon: 'settings-2', title: 'Personalização Total', desc: 'Soluções sob medida para os processos da sua empresa.' },
    { icon: 'shield-check', title: 'Governança de IA', desc: 'Políticas e controles para uso seguro da IA.' },
    { icon: 'lock', title: 'Segurança de Dados', desc: 'Privacidade e proteção de informações sensíveis.' },
    { icon: 'trending-up', title: 'Escalabilidade', desc: 'Cresce junto com a sua operação.' },
    { icon: 'plug', title: 'Integração Completa', desc: 'Conecta aos sistemas que você já utiliza.' },
    { icon: 'target', title: 'Foco em Resultado', desc: 'Eficiência, redução de custos e mais receita.' },
  ];
  return (
    <section id="diferenciais" style={{ position: 'relative', background: '#0a0a12', zIndex: 3, padding: '10vh 5vw' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <span {...rev(0)} className="label-text" style={{ display: 'block', marginBottom: 12, color: T.p }}>Por que escolher o Laboratório</span>
          <h2 {...rev(1)} style={{ color: '#fff', fontWeight: 700, fontSize: 'clamp(26px, 3.5vw, 44px)', textWrap: 'balance' }}>Seis motivos para implementar IA conosco</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {items.map((d, i) => (
            <div key={d.title} {...rev(i)} className="dif-card" style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: 20, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', transition: 'all 0.3s' }}>
              <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2, background: hexA(T.a, 0.1), border: `1px solid ${hexA(T.a, 0.2)}` }}>
                <Icon name={d.icon} size={20} color={T.a} />
              </div>
              <div>
                <h3 style={{ color: '#fff', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{d.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.6 }}>{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Lei do Bem ─────────────────────── */
function LeiDoBem() {
  const T = useContext(LabTheme);
  const beneficios = [
    { icon: 'receipt', title: 'Dedução Fiscal', desc: 'A Lei do Bem permite deduções de até 34% dos gastos com pesquisa e desenvolvimento tecnológico.' },
    { icon: 'trending-down', title: 'Redução de Custos', desc: 'Diminua os custos da operação com subsídio parcial da folha de pagamento de pesquisadores.' },
    { icon: 'file-check', title: 'Acompanhamento Completo', desc: 'Cuidamos de toda a documentação e processo junto ao MCTI para você.' },
    { icon: 'hand-coins', title: 'Investir em Inovação', desc: 'Transforme o investimento em IA em benefício fiscal real para sua empresa.' },
  ];
  return (
    <section id="lei-do-bem" style={{ position: 'relative', background: '#0a0a12', zIndex: 3, padding: '10vh 5vw' }}>
      <div className="leidobem-grid" style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
        <div>
          <span {...rev(0)} className="label-text" style={{ display: 'block', marginBottom: 12, color: T.a }}>Lei do Bem</span>
          <h2 {...rev(1)} style={{ color: '#fff', fontWeight: 700, marginBottom: 16, lineHeight: 1.1, fontSize: 'clamp(24px, 3vw, 40px)', textWrap: 'balance' }}>Inovação com benefício fiscal</h2>
          <p {...rev(2)} style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, lineHeight: 1.7, marginBottom: 16 }}>
            A <span style={{ color: '#fff', fontWeight: 600 }}>Lei do Bem (Lei n. 11.196/2005)</span> é uma política de incentivo fiscal do governo federal que beneficia empresas que investem em pesquisa, desenvolvimento e inovação tecnológica no Brasil.
          </p>
          <p {...rev(3)} style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, lineHeight: 1.7, marginBottom: 24 }}>
            Atuamos junto às empresas para estruturar projetos de IA enquadráveis na Lei do Bem, garantindo que o investimento em inovação se traduza em <span style={{ color: T.a, fontWeight: 500 }}>redução de impostos e maior retorno financeiro</span>.
          </p>
          <a {...rev(4)} href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="gradient-cta cta-lift" style={{ color: '#fff', fontWeight: 600, fontSize: 14, padding: '14px 28px', borderRadius: 10, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Icon name="receipt" size={16} /> Quero saber mais sobre a Lei do Bem
          </a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
          {beneficios.map((b, i) => (
            <div key={b.title} {...rev(i, '')} className="dif-card" style={{ padding: 20, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', transition: 'all 0.3s' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12, background: hexA(T.a, 0.1), border: `1px solid ${hexA(T.a, 0.2)}` }}>
                <Icon name={b.icon} size={18} color={T.a} />
              </div>
              <h3 style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{b.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, lineHeight: 1.6 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Processo ─────────────────────── */
function Processo() {
  const T = useContext(LabTheme);
  const etapas = [
    { icon: 'clipboard-list', num: '01', title: 'Coleta de Requisitos', desc: 'Entendemos seus processos, desafios e objetivos no ambiente real da sua operação.' },
    { icon: 'users', num: '02', title: 'Análise e Diagnóstico', desc: 'Mapeamos oportunidades de aplicação de IA com base nos dados coletados.' },
    { icon: 'lightbulb', num: '03', title: 'Proposta Personalizada', desc: 'Desenvolvemos uma solução sob medida para as necessidades identificadas.' },
    { icon: 'rocket', num: '04', title: 'Implementação', desc: 'Entregamos o projeto integrado aos seus sistemas com acompanhamento.' },
  ];
  return (
    <section id="processo" style={{ position: 'relative', background: '#050508', zIndex: 4, padding: '8vh 5vw' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span {...rev(0)} className="label-text" style={{ display: 'block', marginBottom: 12, color: T.p }}>Como Trabalhamos</span>
          <h2 {...rev(1)} style={{ color: '#fff', fontWeight: 700, marginBottom: 12, fontSize: 'clamp(26px, 3.5vw, 44px)', textWrap: 'balance' }}>Da coleta de requisitos ao resultado</h2>
          <p {...rev(2)} style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, maxWidth: 550, margin: '0 auto' }}>Cada projeto começa com uma imersão na operação do cliente.</p>
        </div>

        <div className="video-row" style={{ display: 'flex', flexDirection: 'row', gap: 16, marginBottom: 40, justifyContent: 'center' }}>
          <div {...rev(0)} style={{ flex: 1, maxWidth: 260 }}>
            <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', background: '#000', aspectRatio: '9/16', maxHeight: 360 }}>
              <video src={asset('coleta', 'public/videos/coleta-requisitos.mp4')} controls playsInline preload="metadata" style={{ width: '100%', height: '100%', objectFit: 'cover' }}></video>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, textAlign: 'center', marginTop: 10 }}>Coleta de requisitos em campo</p>
          </div>
          <div {...rev(1)} style={{ flex: 1, maxWidth: 260 }}>
            <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', background: '#000', aspectRatio: '9/16', maxHeight: 360 }}>
              <video src={asset('reciclamas', 'public/videos/reciclamas.mp4')} controls playsInline preload="metadata" style={{ width: '100%', height: '100%', objectFit: 'cover' }}></video>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, textAlign: 'center', marginTop: 10 }}>Case Reciclamas</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
          {etapas.map((e, i) => (
            <div key={e.num} {...rev(i)} className="step-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8, padding: 16, borderRadius: 12, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', transition: 'all 0.3s' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: hexA(T.a, 0.1), border: `1px solid ${hexA(T.a, 0.2)}` }}>
                <Icon name={e.icon} size={16} color={T.a} />
              </div>
              <span style={{ color: hexA(T.a, 0.5), fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{e.num}</span>
              <h4 style={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>{e.title}</h4>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, lineHeight: 1.6 }}>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Equipe ─────────────────────── */
function Equipe() {
  const T = useContext(LabTheme);
  return (
    <section id="equipe" style={{ position: 'relative', overflow: 'hidden', background: '#050508', zIndex: 4, padding: '10vh 5vw' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <div {...rev(0)} style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', marginBottom: 36, border: '1px solid rgba(255,255,255,0.08)', maxWidth: 560, margin: '0 auto 36px' }}>
          <img src={asset('equipe', 'public/images/equipe-lab.jpg')} alt="Equipe do Laboratório PD&I de IA Generativa em eventos, palestras e reuniões com clientes" style={{ width: '100%', height: 'auto', objectFit: 'cover', display: 'block' }} loading="lazy" />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 72, pointerEvents: 'none', background: 'linear-gradient(to top, #050508, transparent)' }}></div>
        </div>
        <div {...rev(1)} style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
          <svg style={{ margin: '0 auto 16px', opacity: 0.2 }} width="32" height="24" viewBox="0 0 32 24" fill="none">
            <path d="M10.67 0L6.67 4H2.67C1.2 4 0 5.2 0 6.67V21.33C0 22.8 1.2 24 2.67 24H13.33C14.8 24 16 22.8 16 21.33V6.67C16 5.2 14.8 4 13.33 4H9.33L13.33 0H10.67ZM29.33 0L25.33 4H21.33C19.87 4 18.67 5.2 18.67 6.67V21.33C18.67 22.8 19.87 24 21.33 24H32V6.67C32 5.2 30.8 4 29.33 4H25.33L29.33 0Z" fill={T.p}></path>
          </svg>
          <blockquote style={{ color: '#fff', fontWeight: 600, lineHeight: 1.35, margin: 0, fontSize: 'clamp(18px, 2.2vw, 24px)', textWrap: 'balance' }}>
            Grandes empresas não são formadas apenas por boas estratégias, mas por pessoas que escolhem dar o seu melhor todos os dias.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── CTA Final ─────────────────────── */
function CTAFinal() {
  const T = useContext(LabTheme);
  const channels = [
    { icon: 'message-circle', label: 'WhatsApp', href: WHATSAPP, primary: true },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/laborat%C3%B3rio-de-ia-generativa/posts/?feedView=all' },
    { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/laboratoriodeiagenerativa/' },
    { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCevWu5qCrRzNmdgzhzIK76w' },
    { icon: 'globe', label: 'Site Oficial', href: 'https://www.laboratorioiagenerativa.com.br/' },
  ];
  return (
    <section id="contato" style={{ position: 'relative', background: '#0a0a12', zIndex: 5, padding: '12vh 5vw' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <div {...rev(0)} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 999, marginBottom: 24, border: `1px solid ${hexA(T.a, 0.2)}`, background: hexA(T.a, 0.05) }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: T.a }}></span>
          <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: T.a }}>Vamos conversar</span>
        </div>
        <h2 {...rev(1)} style={{ color: '#fff', fontWeight: 800, marginBottom: 16, lineHeight: 1.08, fontSize: 'clamp(28px, 4vw, 48px)', textWrap: 'balance' }}>Pronto para implementar IA na sua empresa?</h2>
        <p {...rev(2)} style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, marginBottom: 40, maxWidth: 480, margin: '0 auto 40px' }}>Fale com nossos especialistas e descubra como a Inteligência Artificial pode transformar seus resultados.</p>
        <div {...rev(3)} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          {channels.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              className={c.primary ? 'gradient-cta cta-lift' : 'cta-outline'}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 24px', borderRadius: 10, fontWeight: 600, fontSize: 14, color: c.primary ? '#fff' : 'rgba(255,255,255,0.7)', border: c.primary ? 'none' : '1px solid rgba(255,255,255,0.15)', transition: 'all 0.3s' }}>
              <Icon name={c.icon} size={16} /> {c.label}
            </a>
          ))}
        </div>
        <p {...rev(4)} style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12, marginTop: 40, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Instalado no Centro de Inovação Blumenau</p>
      </div>
    </section>
  );
}

/* ─────────────────────── Footer ─────────────────────── */
function Footer() {
  const T = useContext(LabTheme);
  const socials = [
    { icon: 'linkedin', href: 'https://www.linkedin.com/company/laborat%C3%B3rio-de-ia-generativa/posts/?feedView=all' },
    { icon: 'instagram', href: 'https://www.instagram.com/laboratoriodeiagenerativa/' },
    { icon: 'youtube', href: 'https://www.youtube.com/channel/UCevWu5qCrRzNmdgzhzIK76w' },
    { icon: 'globe', href: 'https://www.laboratorioiagenerativa.com.br/' },
    { icon: 'message-circle', href: WHATSAPP },
  ];
  return (
    <footer id="footer" style={{ position: 'relative', background: '#050508', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '5vh 5vw', zIndex: 10 }}>
      <div className="footer-row" style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
        <div className="footer-brand" style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <Wordmark size={14} row={true} />
          <span className="hide-sm" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>|</span>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 6, lineHeight: 1.5 }}>
            <Icon name="map-pin" size={13} color={T.a} />
            Centro de Inovação Blumenau · Rua São Paulo, 3366 · Itoupava Seca · Blumenau/SC · CEP 89030-000
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {socials.map((s) => (
            <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" className="footer-social" style={{ color: 'rgba(255,255,255,0.3)', transition: 'all 0.2s', display: 'inline-flex' }}>
              <Icon name={s.icon} size={17} />
            </a>
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11 }}>© 2025 Laboratório PD&I de IA Generativa. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

Object.assign(window, { Header, Hero, PrimeiroPD, Diferenciais, LeiDoBem, Processo, Equipe, CTAFinal, Footer, LabIcon: Icon });
