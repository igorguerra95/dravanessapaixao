import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-subtle border border-hairline p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-gold-soft border border-gold-hairline flex items-center justify-center mb-4">
          <ShieldCheck className="w-6 h-6 text-gold-ink" strokeWidth={1.6} />
        </div>
        <p className="text-sm font-semibold text-ink">{fallbackTitle}</p>
        <p className="text-xs text-muted-ink mt-1 max-w-xs">
          Consultório Odontológico Dra. Vanessa Paixão
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
