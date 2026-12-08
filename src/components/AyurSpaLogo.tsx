import React from 'react';

interface AyurSpaLogoProps {
  variant?: 'mark' | 'horizontal' | 'full';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadgeCard?: boolean;
  className?: string;
}

const HEIGHT_MAP = {
  sm: 'h-10 sm:h-11',
  md: 'h-14 sm:h-16',
  lg: 'h-24 sm:h-28',
  xl: 'h-32 sm:h-40',
} as const;

/**
 * Displays the user's official green botanical AYUR SPA logo seamlessly on light surfaces
 * using mix-blend-multiply so the ivory background flows cleanly without any rectangular box.
 */
export const AyurSpaLogo: React.FC<AyurSpaLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  showBadgeCard = false,
  className = '',
}) => {
  const heightCls = HEIGHT_MAP[size];

  if (variant === 'mark') {
    return (
      <div
        className={`inline-flex items-center justify-center ${
          showBadgeCard
            ? 'rounded-2xl bg-white/95 p-2.5 border border-[#0F4A1E]/12 shadow-sm'
            : ''
        } ${className}`}
      >
        <img
          src="/images/ayurspa-logo.jpg"
          alt="Coorg Ayur Spa Logo"
          className={`${heightCls} w-auto object-contain mix-blend-multiply select-none`}
        />
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src="/images/ayurspa-logo.jpg"
          alt="Coorg Ayur Spa Official Logo"
          className={`${heightCls} w-auto object-contain mix-blend-multiply select-none`}
        />
        <div className="hidden sm:flex flex-col leading-none pl-2.5 border-l border-[#0F4A1E]/20">
          <span className="text-[10px] tracking-[0.26em] text-[#0F4A1E] uppercase font-medium">
            Coorg Ayur Spa
          </span>
          <span className="text-[9px] tracking-[0.22em] text-[#9A7135] uppercase mt-1">
            Madikeri · Opp. Fort
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col items-center text-center ${className}`}>
      <img
        src="/images/ayurspa-logo.jpg"
        alt="Coorg Ayur Spa — Bring Peace to Body & Senses"
        className={`${heightCls} w-auto object-contain mix-blend-multiply select-none`}
      />
      <span className="mt-2 text-[10px] tracking-[0.32em] text-[#0F4A1E] uppercase font-medium">
        Bring Peace to Body &amp; Senses
      </span>
      <div className="mt-2 flex items-center gap-2 text-[9px] tracking-[0.24em] text-[#9A7135] uppercase">
        <span>Refresh</span>
        <span className="h-1 w-1 rounded-full bg-[#0F4A1E]/50" />
        <span>Restore</span>
        <span className="h-1 w-1 rounded-full bg-[#0F4A1E]/50" />
        <span>Renew</span>
      </div>
    </div>
  );
};
