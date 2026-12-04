import { BRAND_IDENTITY, OFFICIAL_LOGO_PATH } from '../utils/links';

export function BrandHeader() {
  return (
    <header className="relative flex flex-col items-center text-center pt-5 pb-5 sm:pt-10 sm:pb-8">
      {/* Official CS22 Emblem with luminous studio halo */}
      <div className="cs22-logo-reveal relative mb-4 sm:mb-5 flex items-center justify-center">
        {/* Animated ambient studio aura behind the official mark */}
        <div
          aria-hidden="true"
          className="cs22-halo-orbit absolute -inset-7 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(234, 88, 12, 0.24) 0%, rgba(251, 146, 60, 0.14) 42%, rgba(255, 255, 255, 0.5) 75%)',
          }}
        />

        {/* Metallic studio bezel preserving exact 1:1 official logo */}
        <div className="relative rounded-[26px] p-[3px] bg-gradient-to-br from-white via-[#FDBA74]/60 to-[#94A3B8]/55 shadow-[0_22px_50px_-14px_rgba(15,23,42,0.28),0_8px_20px_-6px_rgba(234,88,12,0.18)]">
          <div className="relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-[23px] bg-[#0B0D11]">
            <img
              src={OFFICIAL_LOGO_PATH}
              alt="Logo oficial da CS22"
              width={112}
              height={112}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover select-none"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>

      {/* Brand Title & Institutional Signature */}
      <div
        className="cs22-reveal max-w-xl px-2"
        style={{ animationDelay: '70ms' }}
      >
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
          {BRAND_IDENTITY.name}
        </h1>

        <p className="mt-1.5 font-display text-base sm:text-lg font-semibold tracking-wide bg-gradient-to-r from-[#9A3412] via-[#EA580C] to-[#C2410C] bg-clip-text text-transparent">
          {BRAND_IDENTITY.tagline}
        </p>

        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#475569] max-w-md mx-auto [text-wrap:balance]">
          {BRAND_IDENTITY.complement}
        </p>
      </div>
    </header>
  );
}
