import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: 6, suffix: '+', label: 'PROJETOS EM ANDAMENTO' },
  { number: 5, suffix: '', label: 'PILARES DE ATUAÇÃO' },
  { number: 1, suffix: '', label: 'PRIMEIRO DE SC', display: 'SC' },
];

export default function SobreSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column reveal
      const leftChildren = leftColRef.current?.children;
      if (leftChildren) {
        gsap.fromTo(
          leftChildren[0],
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } }
        );
        gsap.fromTo(
          leftChildren[1],
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, delay: 0.1, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } }
        );
      }

      // Right column reveal
      const rightChildren = rightColRef.current?.children;
      if (rightChildren) {
        gsap.fromTo(
          rightChildren[0],
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } }
        );
        gsap.fromTo(
          rightChildren[1],
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } }
        );
        gsap.fromTo(
          rightChildren[2],
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, delay: 0.4, ease: 'power2.out', transformOrigin: 'left', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } }
        );
        // Stats
        const statContainer = rightChildren[3];
        if (statContainer) {
          gsap.fromTo(
            statContainer.children,
            { opacity: 0, y: 20 },
            {
              opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay: 0.5, ease: 'power2.out',
              scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
              onComplete: () => {
                // Animate counters
                stats.forEach((stat, i) => {
                  if (stat.display) return; // Skip "SC"
                  const el = statRefs.current[i];
                  if (!el) return;
                  const obj = { val: 0 };
                  gsap.to(obj, {
                    val: stat.number,
                    duration: 1.5,
                    ease: 'power2.out',
                    onUpdate: () => {
                      el.textContent = Math.round(obj.val) + stat.suffix;
                    },
                  });
                });
              },
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      style={{ background: '#0A0A12', padding: '12vh 5vw 10vh' }}
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[6vw]">
        {/* Left Column */}
        <div ref={leftColRef}>
          <span className="label-text block mb-[2vh]">SOBRE O LABORATÓRIO</span>
          <h2
            className="text-white font-bold leading-[1.1] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(28px, 3.5vw, 48px)' }}
          >
            Transformamos Inteligência Artificial em soluções aplicáveis ao seu negócio
          </h2>
        </div>

        {/* Right Column */}
        <div ref={rightColRef}>
          <p className="text-[rgba(255,255,255,0.6)] text-[17px] leading-[1.7] mb-6">
            O Laboratório PD&I de IA Generativa nasceu para aproximar empresas das aplicações reais
            da Inteligência Artificial. Atuamos em pesquisa, desenvolvimento e inovação criando
            projetos personalizados capazes de atender necessidades específicas de cada operação.
          </p>
          <p className="text-[rgba(255,255,255,0.6)] text-base leading-[1.7] mb-8">
            Desenvolvemos soluções sob medida para áreas como vendas, atendimento, logística,
            engenharia, gestão, análise de dados e automação de processos. Nossa abordagem combina
            tecnologia, estratégia e conhecimento operacional para gerar impacto mensurável.
          </p>
          {/* Divider */}
          <div className="w-[60px] h-[2px] bg-[#4A9EFF] mb-8" />
          {/* Stats */}
          <div className="flex flex-wrap gap-8">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span
                  ref={(el) => { statRefs.current[i] = el; }}
                  className="text-[#4A9EFF] font-bold text-[32px]"
                >
                  {stat.display || '0'}
                </span>
                <span className="label-text">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
