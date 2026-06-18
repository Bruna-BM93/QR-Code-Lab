import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, FlaskConical, Microscope } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function PrimeiroPDSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 25 },
          {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="primeiro-pd"
      ref={sectionRef}
      className="relative"
      style={{ background: '#050508', zIndex: 2, padding: '8vh 5vw' }}
    >
      <div ref={contentRef} className="max-w-[900px] mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-[#9D72FF]/20 bg-[#9D72FF]/5">
          <Award size={14} className="text-[#9D72FF]" />
          <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#9D72FF]">
            Referência Nacional
          </span>
        </div>

        {/* Headline */}
        <h2
          className="text-white font-extrabold mb-4 leading-[1.08]"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)', textWrap: 'balance' }}
        >
          O primeiro Laboratório de Pesquisa, Desenvolvimento e Inovação em IA Generativa do Brasil
        </h2>

        <p className="text-white/50 text-base max-w-[600px] mx-auto mb-8">
          Não somos apenas uma consultoria de IA. Somos um laboratório de PD&I oficial,
          conectado ao ecossistema de inovação de Santa Catarina e reconhecido
          por instituições como Fundação Fritz Müller, Blusoft, FURB e Centro de Inovação Blumenau.
        </p>

        {/* Three pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: FlaskConical, title: 'Pesquisa', desc: 'Investigação contínua das fronteiras da IA aplicada a negócios.' },
            { icon: Microscope, title: 'Desenvolvimento', desc: 'Criação de soluções sob medida para cada operação.' },
            { icon: Award, title: 'Inovação', desc: 'Transformação real de processos com tecnologia de ponta.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-3 p-5 rounded-xl"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(157, 114, 255, 0.1)', border: '1px solid rgba(157, 114, 255, 0.25)' }}
              >
                <Icon size={22} className="text-[#9D72FF]" />
              </div>
              <h3 className="text-white font-semibold text-[15px]">{title}</h3>
              <p className="text-white/45 text-[13px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
