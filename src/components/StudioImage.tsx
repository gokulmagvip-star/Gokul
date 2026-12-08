import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function StudioImage({ src, alt, title, className = '' }: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EDE9E0] text-[#57534E] p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#2B4C3B] mb-2" strokeWidth={1.5} />
        <span className="font-display text-sm text-[#1C1B18]">{title || 'Handmade with Love'}</span>
        <span className="text-xs text-[#6B665E] mt-1 max-w-[22ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
