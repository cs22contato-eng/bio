/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AmbientBackground } from './components/AmbientBackground';
import { BrandFooter } from './components/BrandFooter';
import { BrandHeader } from './components/BrandHeader';
import { UnitCard } from './components/UnitCard';
import { WhatsAppCTA } from './components/WhatsAppCTA';
import { BUSINESS_UNITS } from './utils/links';

export default function App() {
  const primaryUnit = BUSINESS_UNITS[0];

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col justify-between">
      <AmbientBackground />

      <main className="relative z-10 mx-auto w-full max-w-xl px-4 sm:px-6 flex-1 flex flex-col justify-center">
        <BrandHeader />

        {/* Single Centered Card — Soluções Digitais e Marketing */}
        <section aria-label="Soluções Digitais e Marketing da CS22">
          <UnitCard unit={primaryUnit} />
        </section>

        {/* Direct Contact CTA */}
        <WhatsAppCTA />
      </main>

      <div className="relative z-10 mx-auto w-full max-w-xl px-4 sm:px-6">
        <BrandFooter />
      </div>
    </div>
  );
}
