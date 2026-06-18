import { type LucideIcon } from 'lucide-react';

interface BotaoSocialProps {
  href: string;
  icon: LucideIcon;
  label: string;
}

export default function BotaoSocial({ href, icon: Icon, label }: BotaoSocialProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200 hover:border-[rgba(74,158,255,0.3)] group"
      style={{
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Icon size={18} className="text-[rgba(255,255,255,0.6)] group-hover:text-white transition-colors duration-200" />
      <span className="text-[13px] font-medium text-[rgba(255,255,255,0.6)] group-hover:text-white transition-colors duration-200">
        {label}
      </span>
    </a>
  );
}
