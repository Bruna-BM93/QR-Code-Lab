import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EquipeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 1.02, y: 30 },
          {
            opacity: 1, scale: 1, y: 0, duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          }
        );
      }

      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.7, delay: 0.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="equipe"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#050508', zIndex: 4, padding: '10vh 5vw' }}
    >
      <div className="max-w-[1000px] mx-auto">
        {/* Full-width team image */}
        <div
          ref={imageRef}
          className="relative rounded-2xl overflow-hidden mb-10 border border-white/[0.08]"
        >
          <img
            src="/images/equipe-lab.jpg"
            alt="Equipe do Laboratorio PD&I de IA Generativa em eventos, palestras e reunioes com clientes"
            className="w-full h-auto object-cover"
            loading="lazy"
          />
          {/* Subtle gradient overlay at bottom for blending */}
          <div
            className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
            style={{ background: 'linear-gradient(to top, #050508, transparent)' }}
          />
        </div>

        {/* Quote */}
        <div ref={quoteRef} className="text-center max-w-[750px] mx-auto">
          <svg
            className="mx-auto mb-4 opacity-20"
            width="32" height="24" viewBox="0 0 32 24" fill="none"
          >
            <path
              d="M10.67 0L6.67 4H2.67C1.2 4 0 5.2 0 6.67V21.33C0 22.8 1.2 24 2.67 24H13.33C14.8 24 16 22.8 16 21.33V6.67C16 5.2 14.8 4 13.33 4H9.33L13.33 0H10.67ZM29.33 0L25.33 4H21.33C19.87 4 18.67 5.2 18.67 6.67V21.33C18.67 22.8 19.87 24 21.33 24H32C32 22.8 30.8 24 29.33 24V6.67C29.33 5.2 30.8 4 29.33 4H25.33L29.33 0Z"
              fill="#9D72FF"
            />
          </svg>

          <blockquote
            className="text-white font-semibold leading-[1.35] mb-4"
            style={{ fontSize: 'clamp(17px, 2vw, 22px)', textWrap: 'balance' }}
          >
            Grandes empresas não sao formadas apenas por boas estratégias, mas por pessoas
            que escolhem dar o seu melhor todos os dias.
          </blockquote>

          <p
            className="text-white/45 leading-[1.7]"
            style={{ fontSize: 'clamp(13px, 1.2vw, 15px)', textWrap: 'pretty' }}
          >
            Porque a inovação não acontece sozinha. Ela acontece quando pessoas, tecnologia
            e visao caminham juntas, transformando desafios em oportunidades e ideias em resultados.
          </p>
        </div>
      </div>
    </section>
  );
}
