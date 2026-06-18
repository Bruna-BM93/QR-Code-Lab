import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, KeyRound, EyeOff, Shield, Scale, Server, AlertTriangle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SecurityItem {
  icon: LucideIcon;
  text: string;
}

const securityItems: SecurityItem[] = [
  { icon: Database, text: 'Governança de dados' },
  { icon: KeyRound, text: 'Controle de acessos' },
  { icon: EyeOff, text: 'Privacidade' },
  { icon: Shield, text: 'Segurança da informação' },
  { icon: Scale, text: 'Conformidade regulatória' },
  { icon: Server, text: 'Ambientes corporativos protegidos' },
  { icon: AlertTriangle, text: 'Redução de riscos operacionais' },
];

export default function GovernancaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column
      if (leftRef.current) {
        const children = leftRef.current.children;
        gsap.fromTo(children[0], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } });
        gsap.fromTo(children[1], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.1, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } });
        gsap.fromTo(children[2], { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } });
        gsap.fromTo(children[3], { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } });
      }

      // Right column items
      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current.children,
          { opacity: 0, y: 20, x: 15 },
          {
            opacity: 1, y: 0, x: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: rightRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="governanca"
      ref={sectionRef}
      style={{ background: '#050508', padding: '12vh 5vw' }}
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[6vw]">
        {/* Left Column */}
        <div ref={leftRef}>
          <span className="label-text block mb-[2vh]" style={{ color: '#9D72FF' }}>
            GOVERNANÇA E SEGURANÇA
          </span>
          <h2
            className="text-white font-bold leading-[1.15] mb-[3vh]"
            style={{ fontSize: 'clamp(26px, 3vw, 44px)' }}
          >
            Inteligência Artificial com segurança, controle e responsabilidade
          </h2>
          <p className="text-[rgba(255,255,255,0.6)] text-lg font-medium leading-[1.7] mb-6">
            A adoção da Inteligência Artificial exige mais do que tecnologia. Exige estrutura,
            controle e visão estratégica.
          </p>
          <p className="text-[rgba(255,255,255,0.6)] text-base leading-[1.7]">
            Nosso objetivo é permitir que empresas utilizem Inteligência Artificial de forma segura,
            estratégica e sustentável.
          </p>
        </div>

        {/* Right Column - Security Items */}
        <div ref={rightRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {securityItems.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="group flex items-start gap-3 p-4 rounded-lg transition-all duration-250 hover:bg-[rgba(74,158,255,0.08)] hover:border-[rgba(74,158,255,0.15)] hover:scale-[1.01]"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <Icon
                size={18}
                className="text-[#4A9EFF] group-hover:text-[#9D72FF] transition-colors duration-250 mt-0.5 flex-shrink-0"
              />
              <span className="text-white font-medium text-[15px]">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
