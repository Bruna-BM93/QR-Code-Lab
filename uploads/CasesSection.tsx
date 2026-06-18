import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cases = [
  {
    image: '/images/case-calcme.jpg',
    name: 'Calcme',
    desc: 'Plataforma com IA para cálculos e automação de processos.',
    tag: 'AUTOMAÇÃO',
  },
  {
    image: '/images/case-selectdata.jpg',
    name: 'Select Data',
    desc: 'Análise inteligente de dados para decisões estratégicas.',
    tag: 'ANÁLISE DE DADOS',
  },
  {
    image: '/images/case-movcargas.jpg',
    name: 'MovCargas',
    desc: 'Automação e eficiência operacional para logística.',
    tag: 'LOGÍSTICA',
  },
];

export default function CasesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.5, stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cases"
      ref={sectionRef}
      className="relative"
      style={{ background: '#050508', zIndex: 4, padding: '10vh 5vw' }}
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
          <span className="label-text block mb-3" style={{ color: '#4A9EFF' }}>
            Projetos Entregues
          </span>
          <h2
            className="text-white font-bold"
            style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', textWrap: 'balance' }}
          >
            Cases que geram resultado real
          </h2>
        </div>

        {/* Simple card grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {cases.map((c) => (
            <div
              key={c.name}
              className="group rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#9D72FF]/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] hover:scale-[1.02]"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div className="h-[180px] overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-bold text-lg">{c.name}</h3>
                  <span
                    className="px-2.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider"
                    style={{
                      background: 'rgba(157, 114, 255, 0.12)',
                      color: '#9D72FF',
                      border: '1px solid rgba(157, 114, 255, 0.25)',
                    }}
                  >
                    {c.tag}
                  </span>
                </div>
                <p className="text-white/50 text-[14px] leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <p className="text-white/40 text-sm mb-3">
            Quer ver mais? Acompanhe nossos conteúdos.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/laboratoriodeiagenerativa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A9EFF] text-sm font-medium hover:text-white transition-colors underline underline-offset-2"
            >
              Instagram
            </a>
            <span className="text-white/20">|</span>
            <a
              href="https://www.youtube.com/channel/UCevWu5qCrRzNmdgzhzIK76w"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A9EFF] text-sm font-medium hover:text-white transition-colors underline underline-offset-2"
            >
              YouTube
            </a>
            <span className="text-white/20">|</span>
            <a
              href="https://www.laboratorioiagenerativa.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4A9EFF] text-sm font-medium hover:text-white transition-colors underline underline-offset-2"
            >
              Site Oficial
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
