import { useState } from 'react';
import { FLAVOR_VARIANTS, PATHOK_HOUSES } from '../data/bakpiaData';

type FlavorFilter = 'all' | 'classic' | 'contemporary';

function SensoryBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#57534E]">{label}</span>
        <span className="font-mono text-[#1C1917] tabular-nums">{value} / 5</span>
      </div>
      <div className="h-1.5 w-full bg-[#E2DACB] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#78350F] rounded-full transition-[width] duration-200"
          style={{ width: `${(value / 5) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function FlavorAndHousesSection() {
  const [filter, setFilter] = useState<FlavorFilter>('all');
  const [selectedHouseNumber, setSelectedHouseNumber] = useState<string>(PATHOK_HOUSES[0].number);

  const visibleFlavors = FLAVOR_VARIANTS.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const activeHouse =
    PATHOK_HOUSES.find((house) => house.number === selectedHouseNumber) ?? PATHOK_HOUSES[0];

  return (
    <section id="houses" className="border-b border-[#E2DACB] py-16 lg:py-20 bg-[#F3EFE7]/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part A: Flavor & Sensory Matrix */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.18em] text-[#78350F] font-medium mb-2">
                04. Sensory & Variant Taxonomy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
                From Classic Mung Bean to Modern Variations
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter flavor variants"
              className="inline-flex items-center gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE] rounded-lg shrink-0"
            >
              {(
                [
                  { id: 'all', label: 'All Variants' },
                  { id: 'classic', label: 'Classic (1948–70s)' },
                  { id: 'contemporary', label: 'Contemporary' },
                ] as const
              ).map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] ${
                      isActive
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleFlavors.map((variant) => (
              <article
                key={variant.id}
                className="bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#78716C] mb-2">
                    <span className="capitalize font-medium text-[#78350F]">
                      {variant.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">Est. {variant.eraIntroduced}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{variant.shelfLifeDays}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {variant.name}
                  </h3>
                  <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                    {variant.fillingBase}. <span className="italic">{variant.aromaNote}.</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2DACB] space-y-2.5">
                  <SensoryBar label="Sweetness" value={variant.sweetness} />
                  <SensoryBar label="Crust Crispness" value={variant.crispness} />
                  <SensoryBar label="Core Moisture" value={variant.moisture} />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part B: House-Number Geography Schematic */}
        <div className="pt-14 border-t border-[#D6CEBE]">
          <div className="max-w-3xl mb-10">
            <p className="text-xs uppercase tracking-[0.18em] text-[#78350F] font-medium mb-2">
              05. Street-Number Provenance
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Why Bakpia Brands Are Named After Numbers
            </h2>
            <p className="mt-3 text-base text-[#44403C] leading-relaxed">
              Numbers on Yogyakarta bakpia boxes—such as 75, 25, 145, or 88—are not flavor codes or quality scores. They commemorate the original house numbers along Jalan Pathuk (now Jalan AIP II KS Tubun), helping returning visitors find the exact family hearth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Street Schematic SVG */}
            <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#78716C] mb-4">
                <span className="uppercase tracking-widest font-medium">
                  Schematic · Jalan AIP II KS Tubun (Pathok)
                </span>
                <span className="font-mono">Ngampilan, Yogyakarta</span>
              </div>

              <svg
                viewBox="0 0 640 240"
                className="w-full h-auto select-none my-2"
                role="img"
                aria-label="Schematic map of Jalan Pathuk showing historic bakpia house numbers 75, 25, 145, and 88"
              >
                {/* Roadway */}
                <rect x="20" y="96" width="600" height="48" rx="4" fill="#EBE6DF" />
                <line
                  x1="36"
                  y1="120"
                  x2="604"
                  y2="120"
                  stroke="#A8A29E"
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                />
                <text
                  x="320"
                  y="124"
                  textAnchor="middle"
                  className="fill-[#57534E] text-[10px] tracking-[0.2em]"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  JALAN PATHUK (AIP II KS TUBUN)
                </text>

                {/* Compass Indicators */}
                <text
                  x="30"
                  y="113"
                  className="fill-[#78716C] text-[9px]"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  ← WEST
                </text>
                <text
                  x="610"
                  y="113"
                  textAnchor="end"
                  className="fill-[#78716C] text-[9px]"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  TO MALIOBORO →
                </text>

                {/* Interactive House Plaques */}
                {PATHOK_HOUSES.map((house) => {
                  const cx = (house.xPercent / 100) * 600 + 20;
                  const isNorth = house.ySide === 'north';
                  const boxY = isNorth ? 22 : 162;
                  const lineY1 = isNorth ? 76 : 162;
                  const lineY2 = isNorth ? 96 : 144;
                  const isSelected = house.number === activeHouse.number;

                  return (
                    <g
                      key={house.number}
                      onClick={() => setSelectedHouseNumber(house.number)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect Bakpia ${house.number}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedHouseNumber(house.number);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      <line
                        x1={cx}
                        y1={lineY1}
                        x2={cx}
                        y2={lineY2}
                        stroke={isSelected ? '#78350F' : '#A8A29E'}
                        strokeWidth={isSelected ? 2 : 1}
                      />
                      <circle
                        cx={cx}
                        cy={lineY2}
                        r="4"
                        fill={isSelected ? '#78350F' : '#78716C'}
                      />
                      <rect
                        x={cx - 48}
                        y={boxY}
                        width="96"
                        height="54"
                        rx="6"
                        fill={isSelected ? '#1C1917' : '#F3EFE7'}
                        stroke={isSelected ? '#78350F' : '#D6CEBE'}
                        strokeWidth={isSelected ? 2 : 1.25}
                      />
                      <text
                        x={cx}
                        y={boxY + 24}
                        textAnchor="middle"
                        className={`text-[15px] font-semibold ${
                          isSelected ? 'fill-[#FBF9F5]' : 'fill-[#1C1917]'
                        }`}
                        style={{ fontFamily: 'Cormorant Garamond, serif' }}
                      >
                        {house.number}
                      </text>
                      <text
                        x={cx}
                        y={boxY + 41}
                        textAnchor="middle"
                        className={`text-[10px] ${
                          isSelected ? 'fill-[#E7D8C3]' : 'fill-[#78716C]'
                        }`}
                        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                      >
                        Est. {house.founded}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <p className="text-xs text-[#78716C] mt-2">
                Select any numbered street plaque above to review its baking style and heritage profile.
              </p>
            </div>

            {/* Selected House Detail Panel */}
            <div className="lg:col-span-5 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg p-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#E2DACB] pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#78350F] font-medium">
                      Heritage House Profile
                    </p>
                    <h3 className="font-serif text-3xl font-semibold text-[#1C1917] mt-1">
                      Pathok {activeHouse.number}
                    </h3>
                  </div>
                  <span className="font-mono text-sm text-[#57534E] tabular-nums">
                    Founded {activeHouse.founded}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
                  {activeHouse.story}
                </p>
              </div>

              <dl className="divide-y divide-[#E2DACB] text-sm pt-2 border-t border-[#E2DACB]">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Pastry Texture Style</dt>
                  <dd className="font-medium text-[#1C1917] text-right">{activeHouse.style}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Signature Offering</dt>
                  <dd className="font-medium text-[#1C1917] text-right">
                    {activeHouse.signatureVariant}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
