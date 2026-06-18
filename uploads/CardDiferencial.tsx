import { type LucideIcon } from 'lucide-react';

interface CardDiferencialProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function CardDiferencial({ icon: Icon, title, description }: CardDiferencialProps) {
  return (
    <div
      className="group p-8 rounded-xl transition-all duration-300 hover:border-[rgba(74,158,255,0.2)] hover:bg-[rgba(74,158,255,0.06)] hover:scale-[1.02] hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
      style={{
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[rgba(74,158,255,0.15)]"
        style={{
          background: 'rgba(74, 158, 255, 0.1)',
          border: '1px solid rgba(74, 158, 255, 0.2)',
        }}
      >
        <Icon size={22} className="text-[#4A9EFF]" />
      </div>
      <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
      <p className="text-[rgba(255,255,255,0.6)] text-[15px] leading-relaxed">{description}</p>
    </div>
  );
}
