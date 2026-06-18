import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ClipboardList, Users, Lightbulb, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const etapas = [
  {
    icon: ClipboardList,
    num: '01',
    title: 'Coleta de Requisitos',
    desc: 'Entendemos seus processos, desafios e objetivos no ambiente real da sua operação.',
  },
  {
    icon: Users,
    num: '02',
    title: 'Analise e Diagnóstico',
    desc: 'Mapeamos oportunidades de aplicação de IA com base nos dados coletados.',
  },
  {
    icon: Lightbulb,
    num: '03',
    title: 'Proposta Personalizada',
    desc: 'Desenvolvemos uma solução sob medida para as necessidades identificadas.',
  },
  {
    icon: Rocket,
    num: '04',
    title: 'Implementação',
    desc: 'Entregamos o projeto integrado aos seus sistemas com acompanhamento.',
  },
];

export default function ProcessoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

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

      if (videosRef.current) {
        gsap.fromTo(
          videosRef.current.children,
          { opacity: 0, y: 25, scale: 0.98 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: videosRef.current, start: 'top 85%' },
          }
        );
      }

      if (stepsRef.current) {
        gsap.fromTo(
          stepsRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.5, stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: stepsRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="processo"
      ref={sectionRef}
      className="relative"
      style={{ background: '#050508', zIndex: 4, padding: '8vh 5vw' }}
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-8">
          <span className="label-text block mb-3" style={{ color: '#9D72FF' }}>
            Como Trabalhamos
          </span>
          <h2
            className="text-white font-bold mb-3"
            style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', textWrap: 'balance' }}
          >
            Da coleta de requisitos ao resultado
          </h2>
          <p className="text-white/50 text-base max-w-[550px] mx-auto">
            Cada projeto começa com uma imersao na operacao do cliente.
          </p>
        </div>

        {/* Two videos side by side - always row, compact */}
        <div
          ref={videosRef}
          className="flex flex-row gap-4 mb-8 justify-center"
        >
          <div className="flex-1 max-w-[260px]">
            <div
              className="rounded-xl overflow-hidden border border-white/[0.08] bg-black"
              style={{ aspectRatio: '9/16', maxHeight: 360 }}
            >
              <video
                src="/videos/coleta-requisitos.mp4"
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex-1 max-w-[260px]">
            <div
              className="rounded-xl overflow-hidden border border-white/[0.08] bg-black"
              style={{ aspectRatio: '9/16', maxHeight: 360 }}
            >
              <video
                src="/videos/reciclamas.mp4"
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Steps only */}
        <div ref={stepsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {etapas.map((e) => {
            const Icon = e.icon;
            return (
              <div
                key={e.num}
                className="flex flex-col items-center text-center gap-2 p-4 rounded-xl group"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center group-hover:bg-[#4A9EFF]/15 transition-colors"
                  style={{ background: 'rgba(74, 158, 255, 0.1)', border: '1px solid rgba(74, 158, 255, 0.2)' }}
                >
                  <Icon size={16} className="text-[#4A9EFF]" />
                </div>
                <span className="text-[#4A9EFF]/50 text-[9px] font-bold uppercase tracking-wider">{e.num}</span>
                <h4 className="text-white font-semibold text-[13px]">{e.title}</h4>
                <p className="text-white/40 text-[11px] leading-relaxed">{e.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
