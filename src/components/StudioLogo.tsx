import React from 'react';

interface StudioLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const StudioLogo: React.FC<StudioLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="6" fill="#210E38" />
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="5"
          stroke="#4C1D95"
          strokeWidth="1.5"
        />
        <path
          d="M14 36V12H26.5C31.7467 12 35.5 15.3579 35.5 20.25C35.5 25.1421 31.7467 28.5 26.5 28.5H20.5V36H14Z"
          fill="#FFFFFF"
        />
        <path
          d="M20.5 17.5V23H26C28.2091 23 29.5 21.8807 29.5 20.25C29.5 18.6193 28.2091 17.5 26 17.5H20.5Z"
          fill="#210E38"
        />
        <path d="M25 30.5H35.5V36H25V30.5Z" fill="#EC4899" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-white whitespace-nowrap ${titleSizes[size]}`}
        >
          PADILLA <span className="text-[#F472B6]">STUDIO</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium tracking-wider text-purple-200/80 whitespace-nowrap">
            Diseño que se lleva puesto
          </span>
        )}
      </div>
    </div>
  );
};
