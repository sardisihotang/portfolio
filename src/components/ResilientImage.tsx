import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  draggable?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  eager = false,
  draggable,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--surface-2)] p-4 text-center"
      >
        <ImageOff className="h-6 w-6 text-[var(--muted)]" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      draggable={draggable}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
