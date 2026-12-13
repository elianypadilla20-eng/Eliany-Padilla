import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B1248] via-[#1E0B33] to-[#160826] border border-[#3B1D5E] p-6 text-center ${className}`}
      >
        <ImageIcon className="w-8 h-8 text-[#F472B6] mb-3" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-white">
          {fallbackTitle || alt}
        </p>
        <p className="mt-1 text-xs text-purple-200/70">PADILLA STUDIO</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
