import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Illustration preview unavailable'}
        className={`flex flex-col items-center justify-center bg-bone-dark/60 border border-ink/10 text-ink-muted p-6 text-center ${className}`}
      >
        <ImageOff size={20} className="mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-serif text-sm text-ink">
          {fallbackTitle || alt || 'Artwork Plate'}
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
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
};
