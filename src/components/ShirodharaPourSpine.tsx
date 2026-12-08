import React, { useEffect, useRef, useState } from 'react';

export interface PourChapter {
  id: string;
  code: string;
  label: string;
}

export const POUR_CHAPTERS: PourChapter[] = [
  { id: 'hero', code: '01', label: 'Dhara Pour' },
  { id: 'uruli-pond', code: '02', label: 'Uruli Pond' },
  { id: 'rituals', code: '03', label: 'Eleven Rituals' },
  { id: 'sanctuary', code: '04', label: 'Sanctuary' },
  { id: 'journal', code: '05', label: 'Coorg Journal' },
  { id: 'visit', code: '06', label: 'Madikeri Fort' },
];

interface ShirodharaPourSpineProps {
  scrollProgress: number; // 0..1
  scrollVelocity: number;
  activeSection: string;
  onNavigate: (id: string) => void;
}

/**
 * Light-Theme Shirodhara Golden Oil Pour Scroll Spine:
 * Liquid warm amber-gold oil pours continuously from an antique brass Dhara Patra,
 * swaying subtly with scroll inertia down the sunlit silk-ivory margin.
 */
export const ShirodharaPourSpine: React.FC<ShirodharaPourSpineProps> = ({
  scrollProgress,
  scrollVelocity,
  activeSection,
  onNavigate,
}) => {
  const [sway, setSway] = useState(0);
  const [pulseY, setPulseY] = useState(0);
  const swayState = useRef({ pos: 0, vel: 0, dropPhase: 0 });
  const velocityRef = useRef(scrollVelocity);
  velocityRef.current = scrollVelocity;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const tick = () => {
      const s = swayState.current;
      const targetForce = Math.max(-13, Math.min(13, velocityRef.current * 0.28));
      const accel = (targetForce - s.pos) * 0.085 - s.vel * 0.19;
      s.vel += accel;
      s.pos += s.vel;
      s.dropPhase =
        (s.dropPhase + 0.005 + Math.min(0.025, Math.abs(velocityRef.current) * 0.0008)) % 1;

      setSway(Number(s.pos.toFixed(2)));
      setPulseY(Number(s.dropPhase.toFixed(4)));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const clamped = Math.max(0, Math.min(1, scrollProgress));
  const streamEndY = 40 + clamped * 442;
  const ctrl1X = 24 + sway * 0.72;
  const ctrl2X = 24 - sway * 0.45;
  const tipX = 24 + sway * 0.18;

  const dropY = 40 + pulseY * Math.max(20, streamEndY - 40);
  const dropProgress = (dropY - 40) / 442;
  const dropX =
    24 + sway * 0.72 * Math.sin(dropProgress * Math.PI) * (1 - dropProgress * 0.5);

  return (
    <>
      {/* Desktop Left Architectural Dhara Pour Spine on Light Ivory */}
      <aside
        aria-label="Ritual Scroll Navigation"
        className="fixed left-4 xl:left-7 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center pointer-events-none select-none"
      >
        {/* Antique Brass Dhara Patra Spout Cap */}
        <div className="relative flex flex-col items-center mb-1">
          <svg width="34" height="22" viewBox="0 0 34 22" fill="none">
            <path
              d="M4 4 C8 14, 13 17, 17 20 C21 17, 26 14, 30 4 Z"
              fill="#FAF7F1"
              stroke="#9C7133"
              strokeWidth="1.4"
            />
            <line
              x1="2"
              y1="4"
              x2="32"
              y2="4"
              stroke="#B38846"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle cx="17" cy="20" r="2" fill="#B38846" />
          </svg>
        </div>

        <div className="relative w-[48px] h-[500px]">
          <svg width="48" height="500" viewBox="0 0 48 500" fill="none" className="overflow-visible">
            <defs>
              <linearGradient
                id="lightPourTrack"
                x1="24"
                y1="0"
                x2="24"
                y2="500"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#0F4A1E" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0F4A1E" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient
                id="lightGoldPourStream"
                x1="24"
                y1="0"
                x2="24"
                y2="500"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#D7A757" />
                <stop offset="50%" stopColor="#B37D30" />
                <stop offset="100%" stopColor="#0F4A1E" />
              </linearGradient>
            </defs>

            <line
              x1="24"
              y1="8"
              x2="24"
              y2="484"
              stroke="url(#lightPourTrack)"
              strokeWidth="1.1"
              strokeDasharray="3 5"
            />

            <path
              d={`M 24 8 C ${ctrl1X} ${Math.max(24, streamEndY * 0.35)}, ${ctrl2X} ${Math.max(
                36,
                streamEndY * 0.72
              )}, ${tipX} ${streamEndY}`}
              stroke="url(#lightGoldPourStream)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {streamEndY > 64 && (
              <ellipse cx={dropX} cy={dropY} rx="2.4" ry="3.7" fill="#C79242" opacity="0.9" />
            )}

            <circle cx={tipX} cy={streamEndY} r="3.8" fill="#0F4A1E" stroke="#FAF7F1" strokeWidth="1.2" />
          </svg>

          {POUR_CHAPTERS.map((chapter, idx) => {
            const topPct = 8 + idx * 17.6;
            const isActive = activeSection === chapter.id;
            const isReached = clamped >= idx / (POUR_CHAPTERS.length - 1) - 0.08;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigate(chapter.id)}
                style={{ top: `${topPct}%` }}
                className="pointer-events-auto group absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center focus:outline-none cursor-pointer"
                aria-label={`Jump to ${chapter.label}`}
              >
                <span
                  className={`relative flex items-center justify-center h-3.5 w-3.5 rounded-full border transition-all duration-400 ${
                    isActive
                      ? 'border-[#0F4A1E] bg-[#0F4A1E] scale-125 shadow-[0_0_12px_rgba(15,74,30,0.35)]'
                      : isReached
                        ? 'border-[#B38846] bg-[#FAF7F1]'
                        : 'border-[#0F4A1E]/30 bg-[#FAF7F1]'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-full border border-[#0F4A1E] animate-ping opacity-40" />
                  )}
                </span>

                <span
                  className={`ml-3 whitespace-nowrap font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full shadow-sm backdrop-blur-md transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 translate-x-0 text-[#0F4A1E] bg-white/95 border border-[#0F4A1E]/20 font-medium'
                      : 'opacity-0 -translate-x-2 text-[#4A574D] group-hover:opacity-100 group-hover:translate-x-0 bg-white/95 border border-[#0F4A1E]/12'
                  }`}
                >
                  {chapter.code} · {chapter.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Ivory Uruli Catch Gauge */}
        <div className="mt-1 flex flex-col items-center">
          <svg width="32" height="14" viewBox="0 0 32 14" fill="none">
            <path
              d="M 4 3 C 6 10, 26 10, 28 3"
              stroke="#9C7133"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <ellipse
              cx="16"
              cy="3"
              rx="10"
              ry="2.2"
              stroke="#9C7133"
              strokeWidth="1"
              fill={clamped > 0.92 ? 'rgba(15,74,30,0.22)' : 'none'}
            />
          </svg>
          <span className="mt-1 font-mono text-[9px] tracking-[0.2em] text-[#0F4A1E]/75">
            {Math.round(clamped * 100)}%
          </span>
        </div>
      </aside>

      {/* Mobile & Tablet Top Botanical Pour Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 lg:hidden bg-[#0F4A1E]/10 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#B38846] via-[#1E6B2B] to-[#0F4A1E] relative transition-[width] duration-75"
          style={{ width: `${clamped * 100}%` }}
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#0F4A1E]" />
        </div>
      </div>
    </>
  );
};

export const ShirodharaThreadDivider: React.FC<{ label?: string }> = ({ label }) => (
  <div className="relative flex flex-col items-center justify-center py-6 sm:py-10 select-none pointer-events-none">
    <div className="h-12 w-[1.5px] bg-gradient-to-b from-transparent via-[#B38846]/70 to-[#0F4A1E]" />
    <div className="relative flex items-center justify-center my-1">
      <span className="h-2 w-2 rounded-full bg-[#0F4A1E] shadow-[0_0_10px_rgba(15,74,30,0.3)]" />
      <span className="absolute h-6 w-6 rounded-full border border-[#B38846]/50 animate-ping" />
    </div>
    {label && (
      <span className="mt-3 font-mono text-[10px] tracking-[0.32em] text-[#0F4A1E]/75 uppercase">
        {label}
      </span>
    )}
  </div>
);
