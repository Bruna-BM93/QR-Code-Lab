import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Diferenciais', targetId: 'diferenciais' },
  { label: 'Lei do Bem', targetId: 'lei-do-bem' },
  { label: 'Processo', targetId: 'processo' },
  { label: 'Equipe', targetId: 'equipe' },
  { label: 'Contato', targetId: 'contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: '80vh top',
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });
    return () => { trigger.kill(); };
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
      style={{
        height: 64,
        padding: '0 5vw',
        background: scrolled ? 'rgba(5, 5, 8, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid transparent',
      }}
    >
      <div className="flex items-center justify-between h-full max-w-[1200px] mx-auto">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #4A9EFF, #9D72FF)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="2" fill="white" />
              <ellipse cx="12" cy="12" rx="8" ry="3" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(0 12 12)" />
              <ellipse cx="12" cy="12" rx="8" ry="3" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="8" ry="3" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)" />
            </svg>
          </div>
          <div className="flex flex-col items-start hidden sm:flex">
            <span className="text-white font-bold text-[13px] tracking-tight leading-tight">
              Laboratorio
            </span>
            <span className="text-[#4A9EFF] font-semibold text-[9px] tracking-[0.15em] uppercase leading-tight">
              IA Generativa
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.targetId}
              onClick={() => scrollTo(link.targetId)}
              className="relative text-[12px] font-medium uppercase tracking-[0.08em] text-white/40 hover:text-white transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#4A9EFF] transition-all duration-250 ease-out group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* CTA + Mobile menu */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/+5547996651054"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-cta text-white font-semibold text-[12px] px-5 py-2 rounded-md transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
          >
            Falar com Especialista
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white/60 hover:text-white transition-colors p-1"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 border-b border-white/8 py-4 px-5 flex flex-col gap-3"
          style={{ background: 'rgba(5, 5, 8, 0.95)', backdropFilter: 'blur(12px)' }}
        >
          {navLinks.map((link) => (
            <button
              key={link.targetId}
              onClick={() => scrollTo(link.targetId)}
              className="text-left text-sm font-medium text-white/60 hover:text-white transition-colors py-2"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
