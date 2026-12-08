import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface CampusImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function CampusImage({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  priority = false,
  fallbackTitle = 'Mind Lab Campus',
}: CampusImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#F2ECE1] text-[#524E59] ${aspectClassName} ${className}`}
      >
        <Building2 className="h-7 w-7 text-[#B91C1C]" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-serif text-base text-[#17161F]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F2ECE1] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
      />
    </div>
  );
}
