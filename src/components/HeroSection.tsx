import { ArrowDownRight } from 'lucide-react';
import { IMAGES, KEY_METRICS } from '../data/bakpiaData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section id="top" className="border-b border-[#E2DACB]">
      {/* Operational Utility Ribbon */}
      <div className="border-b border-[#E2DACB] bg-[#F3EFE7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs text-[#57534E]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#1C1917]">Cul.Ex — Culture Exploration</span>
            <span aria-hidden="true">·</span>
            <span>Yogyakarta Culinary Monograph</span>
            <span aria-hidden="true">·</span>
            <span>Pavilion Hall B, Booth 04</span>
          </div>
          <div className="flex items-center gap-2 font-mono tabular-nums text-[11px] text-[#57534E]">
            <span>Live Griddle Demo: 10:00–17:00</span>
            <span aria-hidden="true">·</span>
            <span>Open Tasting</span>
          </div>
        </div>
      </div>

      {/* Main Exhibition Marquee Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#78350F] font-medium mb-4">
                Exhibition Monograph · Living Culinary Heritage
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-semibold text-[#1C1917] tracking-tight">
                Bakpia Pathok: Pastry of Javanese Acculturation
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#44403C] leading-relaxed max-w-xl first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#78350F] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Born in a quiet Yogyakarta lane in 1948, Bakpia Pathok transforms a Fujianese savory pastry into a halal mung bean confection—uniting Chinese lamination technique with Javanese hospitality.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#anatomy"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#1C1917] hover:bg-[#78350F] transition-colors rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]"
              >
                Inspect Pastry Anatomy
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#origins"
                className="px-4 py-2.5 text-sm font-medium text-[#1C1917] border border-[#D6CEBE] hover:border-[#78350F] hover:text-[#78350F] transition-colors rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
              >
                Read Timeline (1948–Today)
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <figure className="h-full flex flex-col">
              <div className="relative flex-1 min-h-[300px] lg:min-h-[380px] overflow-hidden rounded-lg border border-[#D6CEBE] bg-[#F3EFE7]">
                <SafeImage
                  src={IMAGES.hero}
                  alt="Golden-brown Bakpia Pathok pastries arranged on stoneware and woven bamboo, with one split open revealing smooth yellow mung bean filling"
                  fallbackTitle="Bakpia Pathok Study Plate"
                  fallbackSubtitle="Fig. 1 · Classic Mung Bean Cross-Section"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs text-[#57534E]">
                <span className="font-serif italic text-sm text-[#44403C]">
                  Fig. 1 — Freshly pan-roasted Bakpia Pathok showing 18–24 flaky oil-laminated walls and pale-gold mung bean core.
                </span>
                <span className="font-mono text-[11px] text-[#78716C] shrink-0 tabular-nums">
                  ACC. 2026.04
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Reference Strip */}
        <dl className="mt-12 pt-8 border-t border-[#E2DACB] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <dt className="text-xs uppercase tracking-wider text-[#78716C] font-medium">
                {metric.label}
              </dt>
              <dd className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] tabular-nums">
                {metric.value}
              </dd>
              <dd className="text-xs text-[#57534E]">{metric.unit}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
