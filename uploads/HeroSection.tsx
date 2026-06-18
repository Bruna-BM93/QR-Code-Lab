import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const els = contentRef.current?.children;
      if (!els) return;

      gsap.fromTo(
        els,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.12,
          ease: 'power2.out', delay: 0.2,
        }
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=120vh',
        scrub: true,
        onUpdate: (self) => {
          if (contentRef.current) {
            contentRef.current.style.opacity = String(1 - Math.max(0, (self.progress - 0.5) * 2));
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToCases = () => {
    const el = document.getElementById('cases');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full flex items-center justify-center overflow-hidden"
      style={{ height: '100dvh', minHeight: 500 }}
    >
      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(5,5,8,0.4) 0%, rgba(5,5,8,0.6) 50%, rgba(5,5,8,0.85) 100%)',
          zIndex: 6,
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center text-center px-5 sm:px-6 max-w-[950px] mx-auto"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#4A9EFF] animate-pulse" />
          <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-white/50">
            1° do Brasil
          </span>
        </div>

        {/* Headline - commercial, direct */}
        <h1
          className="text-white font-extrabold leading-[1.05] tracking-[-0.02em] mb-6"
          style={{ fontSize: 'clamp(36px, 6vw, 68px)', textWrap: 'balance' }}
        >
          IA Generativa que gera resultado para o seu negócio
        </h1>

        {/* Subheadline - benefit-driven */}
        <p
          className="text-white/60 font-normal leading-[1.7] mb-10 max-w-[600px]"
          style={{ fontSize: 'clamp(17px, 1.3vw, 20px)', textWrap: 'pretty' }}
        >
          Soluções personalizadas de Inteligência Artificial para aumentar produtividade,
          reduzir custos e escalar operações com segurança.
        </p>

        {/* CTAs - primary focus on conversion */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <a
            href="https://wa.me/+5547996651054"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-cta text-white font-semibold text-[15px] px-8 py-4 rounded-lg inline-flex items-center gap-2 hover:scale-[1.03] hover:shadow-[0_4px_30px_rgba(74,158,255,0.35)] active:scale-[0.98] transition-all duration-300"
          >
            <MessageCircle size={18} />
            Falar com Especialista
          </a>
          <button
            onClick={scrollToCases}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-white/20 text-white font-semibold text-[15px] hover:bg-white/5 hover:border-[#4A9EFF]/40 transition-all duration-300 active:scale-[0.98]"
          >
            Ver Cases de Sucesso
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Trust indicators - compact */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-white/40 text-xs tracking-wide uppercase">
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A9EFF" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Governança de IA
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A9EFF" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Segurança de Dados
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A9EFF" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            Escalável
          </span>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/30 text-[10px] uppercase tracking-[0.15em]">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="opacity-30">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  );
}
