import { useState } from 'react';
import { ANATOMY_LAYERS, AnatomyLayer, IMAGES } from '../data/bakpiaData';
import { SafeImage } from './SafeImage';

export function AnatomyInfographicSection() {
  const [activeLayerId, setActiveLayerId] = useState<AnatomyLayer['id']>('core');
  const activeLayer = ANATOMY_LAYERS.find((l) => l.id === activeLayerId) ?? ANATOMY_LAYERS[0];

  return (
    <section id="anatomy" className="border-b border-[#E2DACB] py-16 lg:py-20 bg-[#F3EFE7]/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#78350F] font-medium mb-2">
              02. Structural Cross-Section
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Inside a 45-Gram Bakpia Pathok
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-sm">
            Click any architectural layer in the cross-section diagram or index below to inspect thickness, dough mechanics, and mass distribution.
          </p>
        </div>

        {/* Interactive Cross-Section Diagram + Layer Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Architectural SVG Cross-Section */}
          <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#78716C] mb-4">
              <span className="uppercase tracking-widest font-medium">
                Interactive Cutaway Schematic
              </span>
              <span className="font-mono tabular-nums">52 mm × 24 mm · Scale 4:1</span>
            </div>

            <div className="w-full flex items-center justify-center py-2">
              <svg
                viewBox="0 0 640 340"
                className="w-full max-w-[580px] h-auto select-none"
                role="img"
                aria-label="Interactive cross-section diagram of a Bakpia Pathok pastry showing outer shell, laminated dough layers, mung bean core, and pinched base seal"
              >
                {/* Dimension Baseline */}
                <line x1="80" y1="295" x2="560" y2="295" stroke="#A8A29E" strokeWidth="1" />
                <line x1="80" y1="289" x2="80" y2="301" stroke="#A8A29E" strokeWidth="1" />
                <line x1="560" y1="289" x2="560" y2="301" stroke="#A8A29E" strokeWidth="1" />
                <text
                  x="320"
                  y="314"
                  textAnchor="middle"
                  className="fill-[#57534E] text-[12px]"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  52.0 mm Diameter (Average Artisan Medallion)
                </text>

                {/* Height Measure */}
                <line x1="585" y1="75" x2="585" y2="262" stroke="#A8A29E" strokeWidth="1" />
                <line x1="579" y1="75" x2="591" y2="75" stroke="#A8A29E" strokeWidth="1" />
                <line x1="579" y1="262" x2="591" y2="262" stroke="#A8A29E" strokeWidth="1" />
                <text
                  x="602"
                  y="174"
                  textAnchor="middle"
                  transform="rotate(90 602 174)"
                  className="fill-[#57534E] text-[11px]"
                  style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  24.0 mm
                </text>

                {/* Layer 01: Blistered Outer Crust */}
                <g
                  onClick={() => setActiveLayerId('shell')}
                  className="cursor-pointer transition-opacity"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Layer 01: Blistered Outer Crust"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveLayerId('shell');
                    }
                  }}
                >
                  <path
                    d="M 85 180 C 85 100, 175 74, 320 74 C 465 74, 555 100, 555 180 C 555 244, 495 262, 320 262 C 145 262, 85 244, 85 180 Z"
                    fill={activeLayerId === 'shell' ? '#D97706' : '#E5BA73'}
                    fillOpacity={activeLayerId === 'shell' ? 0.42 : 0.32}
                    stroke={activeLayerId === 'shell' ? '#78350F' : '#8C6239'}
                    strokeWidth={activeLayerId === 'shell' ? 3 : 1.75}
                  />
                  {/* Subtle roast blister marks */}
                  <ellipse cx="220" cy="86" rx="22" ry="4" fill="#9A3412" fillOpacity="0.35" />
                  <ellipse cx="405" cy="84" rx="28" ry="4" fill="#9A3412" fillOpacity="0.32" />
                  <ellipse cx="315" cy="77" rx="34" ry="3.5" fill="#78350F" fillOpacity="0.38" />
                </g>

                {/* Layer 02: Oil-Laminated Inner Layers */}
                <g
                  onClick={() => setActiveLayerId('lamination')}
                  className="cursor-pointer transition-opacity"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Layer 02: Oil-Laminated Inner Layers"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveLayerId('lamination');
                    }
                  }}
                >
                  <path
                    d="M 103 180 C 103 114, 185 90, 320 90 C 455 90, 537 114, 537 180 C 537 232, 480 248, 320 248 C 160 248, 103 232, 103 180 Z"
                    fill={activeLayerId === 'lamination' ? '#B45309' : '#F3E5C8'}
                    fillOpacity={activeLayerId === 'lamination' ? 0.35 : 0.85}
                    stroke={activeLayerId === 'lamination' ? '#78350F' : '#A88961'}
                    strokeWidth={activeLayerId === 'lamination' ? 2.5 : 1.25}
                  />
                  {/* Concentric lamination striations */}
                  <path
                    d="M 114 180 C 114 122, 192 98, 320 98 C 448 98, 526 122, 526 180 C 526 226, 472 240, 320 240 C 168 240, 114 226, 114 180 Z"
                    fill="none"
                    stroke={activeLayerId === 'lamination' ? '#78350F' : '#B89D78'}
                    strokeWidth="1"
                    strokeDasharray="6 4"
                  />
                  <path
                    d="M 124 180 C 124 130, 198 106, 320 106 C 442 106, 516 130, 516 180 C 516 219, 464 233, 320 233 C 176 233, 124 219, 124 180 Z"
                    fill="none"
                    stroke={activeLayerId === 'lamination' ? '#78350F' : '#B89D78'}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </g>

                {/* Layer 03: Steamed Mung Bean Core */}
                <g
                  onClick={() => setActiveLayerId('core')}
                  className="cursor-pointer transition-opacity"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Layer 03: Steamed Mung Bean Core"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveLayerId('core');
                    }
                  }}
                >
                  <path
                    d="M 136 179 C 136 138, 206 116, 320 116 C 434 116, 504 138, 504 179 C 504 213, 456 225, 320 225 C 184 225, 136 213, 136 179 Z"
                    fill={activeLayerId === 'core' ? '#D9C077' : '#E7D59C'}
                    stroke={activeLayerId === 'core' ? '#14532D' : '#A69052'}
                    strokeWidth={activeLayerId === 'core' ? 2.5 : 1.5}
                  />
                  {/* Organic mung bean texture flecks */}
                  <circle cx="240" cy="168" r="2.2" fill="#856E32" fillOpacity="0.4" />
                  <circle cx="290" cy="184" r="1.8" fill="#856E32" fillOpacity="0.35" />
                  <circle cx="356" cy="162" r="2.4" fill="#856E32" fillOpacity="0.4" />
                  <circle cx="408" cy="180" r="1.9" fill="#856E32" fillOpacity="0.35" />
                  <circle cx="322" cy="196" r="2" fill="#856E32" fillOpacity="0.35" />
                </g>

                {/* Layer 04: Hand-Pinched Navel Seal */}
                <g
                  onClick={() => setActiveLayerId('seal')}
                  className="cursor-pointer transition-opacity"
                  role="button"
                  tabIndex={0}
                  aria-label="Select Layer 04: Hand-Pinched Navel Seal"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveLayerId('seal');
                    }
                  }}
                >
                  <path
                    d="M 272 252 C 288 238, 304 234, 320 237 C 336 234, 352 238, 368 252 C 352 262, 288 262, 272 252 Z"
                    fill={activeLayerId === 'seal' ? '#78350F' : '#C79C63'}
                    fillOpacity={activeLayerId === 'seal' ? 0.85 : 0.7}
                    stroke="#78350F"
                    strokeWidth={activeLayerId === 'seal' ? 2.5 : 1.25}
                  />
                  <path
                    d="M 304 252 Q 320 242 336 252"
                    fill="none"
                    stroke="#FBF9F5"
                    strokeWidth="1.5"
                    strokeOpacity="0.8"
                  />
                </g>

                {/* Callout Leaders */}
                <g className="pointer-events-none">
                  {/* 01 Shell */}
                  <line x1="158" y1="95" x2="112" y2="48" stroke="#78350F" strokeWidth="1" />
                  <circle cx="158" cy="95" r="3" fill="#78350F" />
                  <text
                    x="105"
                    y="42"
                    textAnchor="end"
                    className="fill-[#1C1917] text-[12px] font-medium"
                  >
                    01 · Outer Crust
                  </text>

                  {/* 02 Lamination */}
                  <line x1="488" y1="112" x2="528" y2="48" stroke="#78350F" strokeWidth="1" />
                  <circle cx="488" cy="112" r="3" fill="#78350F" />
                  <text
                    x="534"
                    y="42"
                    textAnchor="start"
                    className="fill-[#1C1917] text-[12px] font-medium"
                  >
                    02 · Oil Lamination
                  </text>

                  {/* 03 Core */}
                  <text
                    x="320"
                    y="174"
                    textAnchor="middle"
                    className="fill-[#1C1917] text-[13px] font-semibold"
                  >
                    03 · Steamed Mung Bean Core (54% Mass)
                  </text>

                  {/* 04 Seal */}
                  <line x1="320" y1="256" x2="320" y2="278" stroke="#78350F" strokeWidth="1" />
                  <circle cx="320" cy="256" r="3" fill="#78350F" />
                  <text
                    x="320"
                    y="286"
                    textAnchor="middle"
                    className="fill-[#78350F] text-[11px] font-medium"
                  >
                    04 · Hand-Pinched Navel Seal
                  </text>
                </g>
              </svg>
            </div>

            {/* Layer Selector Tabs */}
            <div className="mt-4 pt-4 border-t border-[#E2DACB] grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ANATOMY_LAYERS.map((layer) => {
                const isSelected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`px-3 py-2.5 text-left rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] ${
                      isSelected
                        ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                        : 'bg-[#F3EFE7] text-[#292524] border-[#D6CEBE] hover:border-[#78350F]'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#E7D8C3]' : 'text-[#78350F]'
                      }`}
                    >
                      Layer {layer.index}
                    </span>
                    <span className="block text-xs font-medium truncate mt-0.5">{layer.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Layer Specification + Ingredients Reference */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg p-6 space-y-5">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E2DACB] pb-4">
                <div>
                  <p className="font-mono text-xs text-[#78350F] tabular-nums">
                    Layer {activeLayer.index} · {activeLayer.javaneseTerm}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                    {activeLayer.name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="block font-mono text-xl font-medium text-[#1C1917] tabular-nums">
                    {activeLayer.massSharePct}%
                  </span>
                  <span className="block text-[11px] text-[#78716C]">Mass Share</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
                {activeLayer.role}
              </p>

              <dl className="divide-y divide-[#E2DACB] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#57534E]">Measured Thickness</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#1C1917]">
                    {activeLayer.thicknessMm}
                  </dd>
                </div>
                <div className="py-2.5 space-y-1">
                  <dt className="text-[#57534E]">Primary Composition</dt>
                  <dd className="font-medium text-[#1C1917]">{activeLayer.composition}</dd>
                </div>
                <div className="py-2.5 space-y-1">
                  <dt className="text-[#57534E]">Thermal & Physical Behavior</dt>
                  <dd className="text-[#44403C]">{activeLayer.thermalNote}</dd>
                </div>
              </dl>
            </div>

            <figure className="bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg p-4">
              <div className="overflow-hidden rounded-md aspect-[4/3] bg-[#F3EFE7]">
                <SafeImage
                  src={IMAGES.ingredients}
                  alt="Raw Bakpia Pathok ingredients arranged on limestone: split yellow mung beans, sifted wheat flour, raw cane sugar, pandan leaf, and coconut oil"
                  fallbackTitle="Core Pantry Ingredients"
                  fallbackSubtitle="Fig. 3 · Mung Bean, Flour, Oil, Pandan"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#57534E]">
                <span className="font-serif italic text-sm text-[#44403C]">
                  Fig. 3 — Five foundational pantry elements: hulled yellow mung beans, wheat flour, cane sugar, pandan leaf, and cold-pressed coconut oil.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
