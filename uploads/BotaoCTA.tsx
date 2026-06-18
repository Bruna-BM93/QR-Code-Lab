import { type LucideIcon } from 'lucide-react';

interface BotaoCTAProps {
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  children: React.ReactNode;
  className?: string;
}

export default function BotaoCTA({
  variant = 'primary',
  href,
  onClick,
  icon: Icon,
  iconPosition = 'left',
  children,
  className = '',
}: BotaoCTAProps) {
  const baseClasses = 'inline-flex items-center gap-2 font-semibold rounded-md transition-all duration-300 cursor-pointer whitespace-nowrap';

  const variantClasses =
    variant === 'primary'
      ? 'gradient-cta text-white px-8 py-4 text-[15px] hover:shadow-[0_4px_30px_rgba(74,158,255,0.3)] hover:scale-[1.03] active:scale-[0.98]'
      : 'bg-transparent border border-white/20 text-white px-7 py-3.5 text-sm hover:bg-[rgba(255,255,255,0.04)] hover:border-[rgba(74,158,255,0.4)] hover:scale-[1.02] active:scale-[0.98]';

  const classes = `${baseClasses} ${variantClasses} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={16} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={16} />}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
