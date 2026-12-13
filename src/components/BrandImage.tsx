import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function BrandImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Timberwolf Plumbing Ltd.',
  loading = 'eager',
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17191B] via-[#0C0D0F] to-[#202428] text-[#F7F8F8] p-8 ${className}`}
      >
        <Wrench className="w-8 h-8 text-[#F07832] mb-3" aria-hidden="true" />
        <span className="font-display font-bold text-sm tracking-wider uppercase text-[#B9C0C6] text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
