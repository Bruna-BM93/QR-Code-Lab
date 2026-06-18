import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Linkedin, Instagram, Youtube, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const channels = [
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/+5547996651054', primary: true },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/laborat%C3%B3rio-de-ia-generativa/posts/?feedView=all', primary: false },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/laboratoriodeiagenerativa/', primary: false },
  { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/channel/UCevWu5qCrRzNmdgzhzIK76w', primary: false },
  { icon: Globe, label: 'Site Oficial', href: 'https://www.laboratorioiagenerativa.com.br/', primary: false },
];

export default function CTAFinalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!contentRef.current) return;

      const children = contentRef.current.children;
      gsap.fromTo(
        children,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="relative"
      style={{ background: '#0A0A12', zIndex: 5, padding: '12vh 5vw' }}
    >
      <div
        ref={contentRef}
        className="max-w-[700px] mx-auto text-center"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 border border-[#4A9EFF]/20 bg-[#4A9EFF]/5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4A9EFF]" />
          <span className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#4A9EFF]">
            Vamos conversar
          </span>
        </div>

        {/* Headline */}
        <h2
          className="text-white font-extrabold mb-4 leading-[1.08]"
          style={{ fontSize: 'clamp(28px, 4vw, 48px)', textWrap: 'balance' }}
        >
          Pronto para implementar IA na sua empresa?
        </h2>

        {/* Sub */}
        <p className="text-white/50 text-base mb-10 max-w-[480px] mx-auto">
          Fale com nossos especialistas e descubra como a Inteligência Artificial pode transformar seus resultados.
        </p>

        {/* Channel buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {channels.map(({ icon: Icon, label, href, primary }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm transition-all duration-300 ${
                primary
                  ? 'gradient-cta text-white hover:scale-[1.03] hover:shadow-[0_4px_30px_rgba(74,158,255,0.35)] active:scale-[0.98]'
                  : 'border border-white/15 text-white/70 hover:bg-white/5 hover:border-[#4A9EFF]/30 hover:text-white active:scale-[0.98]'
              }`}
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
        </div>

        {/* Trust line */}
        <p className="text-white/25 text-xs mt-10 uppercase tracking-[0.1em]">
          Instalado no Centro de Inovação Blumenau
        </p>
      </div>
    </section>
  );
}
