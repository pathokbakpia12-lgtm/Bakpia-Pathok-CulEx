import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle = 'Cul.Ex Archival Plate',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F3EFE7] border border-[#D6CEBE] text-[#57534E] p-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 text-[#78350F]/70 mb-3" strokeWidth={1.5} />
        <p className="font-serif text-lg text-[#1C1917] font-medium">{fallbackTitle}</p>
        <p className="text-xs text-[#78716C] mt-1">{fallbackSubtitle}</p>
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
