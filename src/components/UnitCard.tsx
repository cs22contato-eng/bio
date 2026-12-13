import { useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BusinessUnit, OFFICIAL_LOGO_PATH } from '../utils/links';

interface UnitCardProps {
  unit: BusinessUnit;
  index?: number;
}

export function UnitCard({ unit, index = 0 }: UnitCardProps) {
  const [clicked, setClicked] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const handleLinkClick = () => {
    setClicked(true);
    window.setTimeout(() => setClicked(false), 1800);
  };

  const isCopper = unit.accentTone === 'copper';

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (!card || !sheen) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const tiltX = (0.5 - y) * 6;
    const tiltY = (x - 0.5) * 7;

    card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
    sheen.style.opacity = '1';
    sheen.style.background = isCopper
      ? `radial-gradient(420px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(234, 88, 12, 0.14), rgba(255, 255, 255, 0.45) 38%, transparent 72%)`
      : `radial-gradient(420px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(15, 23, 42, 0.09), rgba(255, 255, 255, 0.52) 38%, transparent 72%)`;
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    const sheen = sheenRef.current;
    if (card) {
      card.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
    if (sheen) {
      sheen.style.opacity = '0';
    }
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        animationDelay: `${130 + index * 80}ms`,
        transformStyle: 'preserve-3d',
      }}
      className="cs22-reveal group cs22-light-glass flex h-full w-full flex-col justify-between rounded-[26px] p-5 sm:p-7 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_30px_70px_-18px_rgba(15,23,42,0.18),0_12px_30px_-12px_rgba(234,88,12,0.16)]"
    >
      {/* Dynamic cursor-reactive specular glass sheen */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 transition-opacity duration-200"
      />

      {/* Top specular metallic copper-silver accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] opacity-75 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: isCopper
            ? 'linear-gradient(90deg, transparent, rgba(234, 88, 12, 0.7), rgba(148, 163, 184, 0.45), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(51, 65, 85, 0.55), rgba(234, 88, 12, 0.4), transparent)',
        }}
      />

      <div className="relative z-10">
        {/* Official Brand Lockup */}
        <div className="flex items-center gap-3.5 mb-4">
          <div className="relative h-12 w-12 sm:h-13 sm:w-13 shrink-0 overflow-hidden rounded-[15px] border border-white/90 bg-[#0A0C10] shadow-[0_10px_24px_-6px_rgba(15,23,42,0.28)]">
            <img
              src={OFFICIAL_LOGO_PATH}
              alt={`Símbolo oficial ${unit.title}`}
              width={52}
              height={52}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover select-none"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-[21px] font-bold tracking-tight text-[#0F172A] leading-tight">
              {unit.title}
            </h2>
            <p
              className={`mt-0.5 text-xs font-semibold tracking-wider uppercase ${
                isCopper ? 'text-[#C2410C]' : 'text-[#334155]'
              }`}
            >
              {unit.eyebrowLabel}
            </p>
          </div>
        </div>

        {/* Concise Unit Description */}
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#334155]">
          {unit.description}
        </p>
      </div>

      {/* Primary Unit CTA Button */}
      <div className="relative z-10 mt-6 pt-1">
        <a
          href={unit.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLinkClick}
          className={`glass-cta-button flex min-h-[52px] w-full items-center justify-between gap-3 rounded-[15px] px-4 sm:px-5 py-3 text-xs sm:text-[13px] font-semibold tracking-wider text-white active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F6FA] ${
            isCopper
              ? 'border border-[#EA580C]/40 bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#C2410C] shadow-[0_14px_32px_-10px_rgba(15,23,42,0.38),0_8px_20px_-8px_rgba(234,88,12,0.35)] hover:shadow-[0_18px_38px_-10px_rgba(234,88,12,0.45)]'
              : 'border border-slate-700/40 bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#334155] shadow-[0_14px_32px_-10px_rgba(15,23,42,0.35)] hover:shadow-[0_18px_38px_-10px_rgba(15,23,42,0.45)]'
          }`}
        >
          <span className="truncate">
            {clicked
              ? `ABRINDO ${unit.unitSubtitle.toUpperCase()}...`
              : unit.ctaLabel}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[#FDBA74] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </article>
  );
}
