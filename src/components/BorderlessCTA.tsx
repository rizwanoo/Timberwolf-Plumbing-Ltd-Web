import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface BorderlessCTAProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  tone?: 'orange' | 'light' | 'dark';
  size?: 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function BorderlessCTA({
  children,
  onClick,
  href,
  external = false,
  tone = 'orange',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}: BorderlessCTAProps) {
  const toneClasses =
    tone === 'orange'
      ? 'text-[#F07832] hover:text-[#ff8f4d]'
      : tone === 'light'
      ? 'text-[#FFFFFF] hover:text-[#F07832]'
      : 'text-[#202428] hover:text-[#F07832]';

  const sizeClasses =
    size === 'lg'
      ? 'text-base sm:text-lg tracking-[0.04em]'
      : 'text-sm sm:text-base tracking-[0.04em]';

  const classes = `tw-cta ${toneClasses} ${sizeClasses} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={classes}
      >
        <span>{children}</span>
        <ArrowRight className="tw-cta-arrow w-5 h-5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      <span>{children}</span>
      <ArrowRight className="tw-cta-arrow w-5 h-5 shrink-0" aria-hidden="true" />
    </button>
  );
}
