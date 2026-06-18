import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Settings2, ShieldCheck, Lock, TrendingUp, Plug, Target } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Diferencial {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const diferenciais: Diferencial[] = [
  {
    icon: Settings2,
    title: 'Personalização Total',
    desc: 'Soluções sob medida para os processos da sua empresa.',
  },
  {
    icon: ShieldCheck,
    title: 'Governança de IA',
    desc: 'Políticas e controles para uso seguro da IA.',
  },
  {
    icon: Lock,
    title: 'Segurança de Dados',
    desc: 'Privacidade e proteção de informações sensíveis.',
  },
  {
    icon: TrendingUp,
    title: 'Escalabilidade',
    desc: 'Cresce junto com a sua operação.',
  },
  {
    icon: Plug,
    title: 'Integração Completa',
    desc: 'Conecta aos sistemas que você já utiliza.',
  },
  {
    icon: Target,
    title: 'Foco em Resultado',
    desc: 'Eficiência, redução de custos e mais receita.',
  },
];

export default function DiferenciaisSection() {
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
          { opacity: 0, y: 25 },
          {
            opacity: 1, y: 0, duration: 0.5, stagger: 0.07,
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
      id="diferenciais"
      ref={sectionRef}
      className="relative"
      style={{ background: '#0A0A12', zIndex: 3, padding: '10vh 5vw' }}
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Header - short and punchy */}
        <div ref={headerRef} className="text-center mb-12">
          <span className="label-text block mb-3" style={{ color: '#9D72FF' }}>
            Por que escolher o Laboratório
          </span>
          <h2
            className="text-white font-bold"
            style={{ fontSize: 'clamp(26px, 3.5vw, 44px)', textWrap: 'balance' }}
          >
            Seis motivos para implementar IA conosco
          </h2>
        </div>

        {/* Compact grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {diferenciais.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.title}
                className="group flex items-start gap-4 p-5 rounded-xl transition-all duration-300 hover:bg-white/[0.06] hover:border-[#4A9EFF]/20 hover:scale-[1.01]"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center mt-0.5 group-hover:bg-[#4A9EFF]/15 transition-colors"
                  style={{ background: 'rgba(74, 158, 255, 0.1)', border: '1px solid rgba(74, 158, 255, 0.2)' }}
                >
                  <Icon size={20} className="text-[#4A9EFF]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-[15px] mb-1">{d.title}</h3>
                  <p className="text-white/50 text-[13px] leading-relaxed">{d.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
