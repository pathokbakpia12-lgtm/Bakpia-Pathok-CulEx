import { useState } from 'react';
import { IMAGES, TIMELINE_ERAS } from '../data/bakpiaData';
import { SafeImage } from './SafeImage';

export function OriginsTimelineSection() {
  const [selectedEraId, setSelectedEraId] = useState<string>(TIMELINE_ERAS[0].id);
  const activeEra = TIMELINE_ERAS.find((e) => e.id === selectedEraId) ?? TIMELINE_ERAS[0];

  return (
    <section id="origins" className="border-b border-[#E2DACB] py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#78350F] font-medium mb-2">
            01. Cultural Origins & Etymology
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
            How a Hokkien Savory Cake Became Yogyakarta’s Sweet Emblem
          </h2>
        </div>

        {/* Etymology Visual Equation */}
        <div className="mb-12 p-6 sm:p-8 bg-[#F3EFE7] border border-[#D6CEBE] rounded-lg">
          <p className="text-xs uppercase tracking-widest text-[#78716C] mb-5">
            Linguistic & Culinary Synthesis
          </p>
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            <div className="md:col-span-3 p-4 bg-[#FBF9F5] border border-[#E2DACB] rounded-md">
              <p className="font-mono text-xs text-[#78350F] mb-1">Hokkien Root</p>
              <p className="font-serif text-2xl font-semibold text-[#1C1917]">Bak (肉)</p>
              <p className="text-sm text-[#57534E] mt-1">Literally "meat"—originally seasoned pork filling</p>
            </div>

            <div className="md:col-span-1 text-center font-serif text-2xl text-[#78350F]" aria-hidden="true">
              +
            </div>

            <div className="md:col-span-3 p-4 bg-[#FBF9F5] border border-[#E2DACB] rounded-md">
              <p className="font-mono text-xs text-[#78350F] mb-1">Hokkien Root</p>
              <p className="font-serif text-2xl font-semibold text-[#1C1917]">Pia (餅)</p>
              <p className="text-sm text-[#57534E] mt-1">Round baked or pan-roasted flaky pastry cake</p>
            </div>

            <div className="md:col-span-1 text-center font-serif text-2xl text-[#78350F]" aria-hidden="true">
              →
            </div>

            <div className="md:col-span-3 p-4 bg-[#1C1917] text-[#FBF9F5] rounded-md">
              <p className="font-mono text-xs text-[#E7D8C3] mb-1">1948 Pathok Adaptation</p>
              <p className="font-serif text-2xl font-semibold">Bakpia Pathok</p>
              <p className="text-sm text-[#D6CEBE] mt-1">
                Halal sweet mung bean paste in oil-laminated dough
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Era Selector Rail + 70/30 Asymmetric Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 7 Columns (60-65% Editorial Narrative & Timeline) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#78716C] mb-3">
                Select Historical Era
              </p>
              <div
                role="tablist"
                aria-label="Bakpia Pathok historical eras"
                className="flex flex-wrap gap-2"
              >
                {TIMELINE_ERAS.map((era) => {
                  const isActive = era.id === activeEra.id;
                  return (
                    <button
                      key={era.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedEraId(era.id)}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] ${
                        isActive
                          ? 'bg-[#78350F] text-[#FBF9F5]'
                          : 'bg-[#F3EFE7] text-[#44403C] border border-[#D6CEBE] hover:border-[#78350F] hover:text-[#1C1917]'
                      }`}
                    >
                      <span className="font-mono tabular-nums">{era.year}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Era Monograph Card */}
            <article
              role="tabpanel"
              aria-label={`${activeEra.year} — ${activeEra.title}`}
              className="pt-6 border-t border-[#E2DACB] space-y-5"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                <span className="font-mono text-[#78350F] font-medium tabular-nums">
                  {activeEra.year}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeEra.kicker}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {activeEra.title}
              </h3>

              <p className="text-base sm:text-lg text-[#292524] leading-relaxed max-w-prose">
                {activeEra.summary}
              </p>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-prose">
                {activeEra.detail}
              </p>

              <div className="pt-4 border-t border-[#E2DACB] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <span className="text-xs uppercase tracking-wider text-[#78716C] font-medium">
                  {activeEra.keyFactLabel}
                </span>
                <span className="text-sm font-medium text-[#1C1917]">
                  {activeEra.keyFactValue}
                </span>
              </div>
            </article>

            {/* Editorial Pull Quote */}
            <blockquote className="py-6 border-y border-[#D6CEBE]">
              <p className="font-serif italic text-xl sm:text-2xl text-[#292524] leading-snug">
                “Replacing lard with plant oil and pork with mung bean was not a compromise—it was an act of neighborliness that gave Yogyakarta a shared table.”
              </p>
              <footer className="mt-3 text-xs text-[#78716C]">
                Cul.Ex Curatorial Field Notes · Kampung Pathok Oral History Archive
              </footer>
            </blockquote>
          </div>

          {/* Right 5 Columns (Margin Figure & Geographic Context) */}
          <aside className="lg:col-span-5 space-y-6">
            <figure>
              <div className="overflow-hidden rounded-lg border border-[#D6CEBE] bg-[#F3EFE7] aspect-[4/3]">
                <SafeImage
                  src={IMAGES.archive}
                  alt="Traditional Javanese timber shopfront with painted house number in Kampung Pathok, Yogyakarta"
                  fallbackTitle="Kampung Pathok Streetscape"
                  fallbackSubtitle="Fig. 2 · Ngampilan Heritage Quarter"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#57534E] leading-relaxed">
                <span className="font-serif italic text-sm text-[#44403C]">
                  Fig. 2 — Morning light along Kampung Pathok (Ngampilan), where residential kitchens doubled as neighborhood pastry counters.
                </span>
              </figcaption>
            </figure>

            <div className="p-5 bg-[#F3EFE7] border border-[#D6CEBE] rounded-lg space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#78350F] font-medium">
                Archival Site Coordinates
              </p>
              <dl className="divide-y divide-[#D6CEBE] text-sm">
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#57534E]">District</dt>
                  <dd className="font-medium text-[#1C1917] text-right">Ngampilan, Yogyakarta</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Historic Street</dt>
                  <dd className="font-medium text-[#1C1917] text-right">Jl. Pathuk (AIP II KS Tubun)</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Distance to Malioboro</dt>
                  <dd className="font-mono tabular-nums text-[#1C1917] text-right">~950 m West</dd>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Original Maker</dt>
                  <dd className="font-medium text-[#1C1917] text-right">Kwik Sun Kwok (1948)</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
