import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Receipt, TrendingDown, FileCheck, HandCoins } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const beneficios = [
  {
    icon: Receipt,
    title: 'Dedução Fiscal',
    desc: 'A Lei do Bem permite deduções de até 34% dos gastos com pesquisa e desenvolvimento tecnológico.',
  },
  {
    icon: TrendingDown,
    title: 'Redução de Custos',
    desc: 'Diminua os custos da operacao com subsidio parcial da folha de pagamento de pesquisadores.',
  },
  {
    icon: FileCheck,
    title: 'Acompanhamento Completo',
    desc: 'Cuidamos de toda a documentacao e processo junto ao MCTI para você.',
  },
  {
    icon: HandCoins,
    title: 'Investir em Inovação',
    desc: 'Transforme o investimento em IA em beneficio fiscal real para sua empresa.',
  },
];

export default function LeiDoBemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current.children,
          { opacity: 0, y: 25 },
          {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current.children,
          { opacity: 0, y: 20, x: 20 },
          {
            opacity: 1, y: 0, x: 0, duration: 0.5, stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: { trigger: rightRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lei-do-bem"
      ref={sectionRef}
      className="relative"
      style={{ background: '#0A0A12', zIndex: 3, padding: '10vh 5vw' }}
    >
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left - Text */}
        <div ref={leftRef}>
          <span className="label-text block mb-3" style={{ color: '#4A9EFF' }}>
            Lei do Bem
          </span>
          <h2
            className="text-white font-bold mb-4 leading-[1.1]"
            style={{ fontSize: 'clamp(24px, 3vw, 40px)', textWrap: 'balance' }}
          >
            Inovação com benefício fiscal
          </h2>
          <p className="text-white/55 text-[16px] leading-[1.7] mb-4">
            A <span className="text-white font-semibold">Lei do Bem (Lei n. 11.196/2005)</span> é uma política
            de incentivo fiscal do governo federal que beneficia empresas que investem em pesquisa,
            desenvolvimento e inovação tecnológica no Brasil.
          </p>
          <p className="text-white/55 text-[16px] leading-[1.7] mb-6">
            Atuamos junto às empresas para estruturar projetos de IA enquadraveis na Lei do Bem,
            garantindo que o investimento em inovação se traduza em{' '}
            <span className="text-[#4A9EFF] font-medium">redução de impostos e maior retorno financeiro</span>.
          </p>
          <a
            href="https://wa.me/+5547996651054"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-cta text-white font-semibold text-sm px-7 py-3.5 rounded-lg inline-flex items-center gap-2 hover:scale-[1.03] hover:shadow-[0_4px_30px_rgba(74,158,255,0.35)] active:scale-[0.98] transition-all duration-300"
          >
            <Receipt size={16} />
            Quero saber mais sobre a Lei do Bem
          </a>
        </div>

        {/* Right - Cards */}
        <div ref={rightRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {beneficios.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-5 rounded-xl transition-all duration-300 hover:bg-white/[0.06] hover:border-[#4A9EFF]/20"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ background: 'rgba(74, 158, 255, 0.1)', border: '1px solid rgba(74, 158, 255, 0.2)' }}
              >
                <Icon size={18} className="text-[#4A9EFF]" />
              </div>
              <h3 className="text-white font-semibold text-[14px] mb-1">{title}</h3>
              <p className="text-white/45 text-[12px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
