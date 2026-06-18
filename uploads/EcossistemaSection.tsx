import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const partners = [
  { name: 'CENTRO DE INOVAÇÃO BLUMENAU', weight: 600 },
  { name: 'FUNDAÇÃO FRITZ MÜLLER', weight: 600 },
  { name: 'BLUSOFT', weight: 700 },
  { name: 'FURB', weight: 700 },
  { name: 'LIZARD TI', weight: 600 },
  { name: 'CIB', weight: 700 },
];

export default function EcossistemaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 15, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="ecossistema"
      ref={sectionRef}
      style={{ background: '#0A0A12', padding: '8vh 5vw 10vh' }}
    >
      <div className="max-w-[1000px] mx-auto text-center">
        {/* Header */}
        <div ref={headerRef}>
          <span className="label-text block mb-[1.5vh]" style={{ color: '#4A9EFF' }}>
            ECOSSISTEMA
          </span>
          <h2
            className="text-white font-bold mb-[2vh] mx-auto max-w-[700px]"
            style={{ fontSize: 'clamp(24px, 2.8vw, 40px)' }}
          >
            Inseridos no principal ecossistema de inovação de Santa Catarina
          </h2>
          <p className="text-[rgba(255,255,255,0.6)] text-[15px] mb-[5vh] mx-auto max-w-[600px]">
            Atuamos próximos de instituições que impulsionam inovação, pesquisa aplicada,
            desenvolvimento tecnológico e transformação digital.
          </p>
        </div>

        {/* Logos Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center"
        >
          {partners.map((p) => (
            <div
              key={p.name}
              className="group p-6 rounded-[10px] transition-all duration-250 hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)]"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <span
                className="text-[rgba(255,255,255,0.6)] group-hover:text-white transition-colors duration-250 text-xs tracking-wider block"
                style={{ fontWeight: p.weight }}
              >
                {p.name}
              </span>
            </div>
          ))}
        </div>

        <p className="label-text mt-[4vh] opacity-50">
          Parceiros do ecossistema de inovação de Blumenau e região.
        </p>
      </div>
    </section>
  );
}
