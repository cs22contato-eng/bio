import { BRAND_IDENTITY, OFFICIAL_LOGO_PATH } from '../utils/links';

export function BrandFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-6 sm:mt-9 border-t border-slate-300/60 pt-4 sm:pt-6 pb-5 sm:pb-8 text-center">
      <div className="flex flex-col items-center gap-1.5 sm:gap-2">
        <div className="flex items-center justify-center gap-2.5">
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="CS22"
            width={20}
            height={20}
            referrerPolicy="no-referrer"
            className="h-5 w-5 rounded-[6px] object-cover border border-slate-300/80 shadow-sm select-none"
            loading="lazy"
            decoding="async"
          />
          <p className="font-display text-xs sm:text-sm font-semibold tracking-wide text-[#1E293B]">
            {BRAND_IDENTITY.footerSummary}
          </p>
        </div>

        <p className="text-xs font-medium tracking-wide text-[#475569]">
          {BRAND_IDENTITY.footerDivisions}
        </p>

        <p className="mt-0.5 text-[11px] font-medium text-[#64748B] tabular-nums">
          © {currentYear} CS22
        </p>
      </div>
    </footer>
  );
}
