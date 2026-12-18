import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CRAFT_STAGES, IMAGES } from '../data/bakpiaData';
import { SafeImage } from './SafeImage';

export function CraftProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CRAFT_STAGES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? CRAFT_STAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === CRAFT_STAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="craft" className="border-b border-[#E2DACB] py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#78350F] font-medium mb-2">
              03. Artisan Production Sequence
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Five Stages from Mung Bean to Griddle
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrev}
              aria-label="Previous production stage"
              className="p-2.5 rounded-md border border-[#D6CEBE] text-[#1C1917] hover:border-[#78350F] hover:text-[#78350F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-[#57534E] px-2 tabular-nums">
              Stage {activeIndex + 1} / {CRAFT_STAGES.length}
            </span>
            <button
              onClick={handleNext}
              aria-label="Next production stage"
              className="p-2.5 rounded-md border border-[#D6CEBE] text-[#1C1917] hover:border-[#78350F] hover:text-[#78350F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5-Stage Horizontal Stepper Rail */}
        <div
          role="tablist"
          aria-label="Production stages"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-10"
        >
          {CRAFT_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.step}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`p-4 text-left rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#F3EFE7] text-[#1C1917] border-[#D6CEBE] hover:border-[#78350F]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-[#E7D8C3]' : 'text-[#78350F]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#D6CEBE]' : 'text-[#78716C]'
                    }`}
                  >
                    {stage.duration}
                  </span>
                </div>
                <p className="text-sm font-medium leading-snug">{stage.title}</p>
              </button>
            );
          })}
        </div>

        {/* Stage Detail + Documentary Photography Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 bg-[#F3EFE7] border border-[#D6CEBE] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-mono font-medium text-[#78350F] tabular-nums">
                  Stage {current.step}
                </span>
                <span aria-hidden="true">·</span>
                <span>{current.equipment}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                {current.title}
              </h3>

              <p className="text-base text-[#292524] leading-relaxed">{current.description}</p>
            </div>

            <div className="space-y-5">
              <dl className="grid grid-cols-2 gap-4 pt-5 border-t border-[#D6CEBE]">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#78716C]">Elapsed Time</dt>
                  <dd className="font-mono text-lg font-medium text-[#1C1917] tabular-nums mt-1">
                    {current.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#78716C]">Thermal Zone</dt>
                  <dd className="font-mono text-lg font-medium text-[#1C1917] tabular-nums mt-1">
                    {current.temperature}
                  </dd>
                </div>
              </dl>

              <div className="p-4 bg-[#FBF9F5] border border-[#E2DACB] rounded-md">
                <p className="text-xs uppercase tracking-wider text-[#78350F] font-medium mb-1">
                  Artisan Bench Note
                </p>
                <p className="text-sm text-[#44403C] leading-relaxed">{current.artisanTip}</p>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[280px] overflow-hidden rounded-lg border border-[#D6CEBE] bg-[#F3EFE7]">
              <SafeImage
                src={IMAGES.roasting}
                alt="Artisan baker using bamboo tongs to turn round Bakpia Pathok pastries on a seasoned cast-iron flat griddle pan"
                fallbackTitle="Cast-Iron Griddle Roasting"
                fallbackSubtitle="Fig. 4 · Stage 05 Dual-Side Baking"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-[#57534E]">
              <span className="font-serif italic text-sm text-[#44403C]">
                Fig. 4 — Gentle heat transfer on a seasoned cast-iron griddle produces Bakpia Pathok’s signature speckled golden skin without drying out the core.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
