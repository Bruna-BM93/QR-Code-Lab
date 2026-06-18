import { Linkedin, Instagram, Youtube, Globe, MessageCircle } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/company/laborat%C3%B3rio-de-ia-generativa/posts/?feedView=all' },
  { icon: Instagram, href: 'https://www.instagram.com/laboratoriodeiagenerativa/' },
  { icon: Youtube, href: 'https://www.youtube.com/channel/UCevWu5qCrRzNmdgzhzIK76w' },
  { icon: Globe, href: 'https://www.laboratorioiagenerativa.com.br/' },
  { icon: MessageCircle, href: 'https://wa.me/+5547996651054' },
];

export default function Footer() {
  return (
    <footer
      className="relative"
      style={{
        background: '#050508',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '5vh 5vw',
        zIndex: 10,
      }}
    >
      <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand + address */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
              <circle cx="12" cy="12" r="2" fill="#4A9EFF" />
              <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#4A9EFF" strokeWidth="1.2" fill="none" transform="rotate(0 12 12)" />
              <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#4A9EFF" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#4A9EFF" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)" />
            </svg>
            <span className="text-white font-bold text-sm tracking-tight">
              Laboratório de IA Generativa
            </span>
          </div>
          <span className="text-white/30 text-xs hidden md:inline">|</span>
          <span className="text-white/30 text-xs text-center md:text-left">
            Blumenau, SC
          </span>
        </div>

        {/* Right: Social icons */}
        <div className="flex items-center gap-5">
          {socialLinks.map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/30 hover:text-[#4A9EFF] hover:scale-110 transition-all duration-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center mt-6 pt-5 border-t border-white/5">
        <p className="text-white/20 text-[11px]">
          &copy; 2025 Laboratório PD&I de IA Generativa. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
