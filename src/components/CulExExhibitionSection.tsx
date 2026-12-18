import { FormEvent, useEffect, useState } from 'react';
import { Check, RotateCcw, Trash2 } from 'lucide-react';
import { CUL_EX_SCHEDULE, FLAVOR_VARIANTS, IMAGES, QUIZ_QUESTIONS } from '../data/bakpiaData';
import { SafeImage } from './SafeImage';

interface TastingNote {
  id: string;
  visitorName: string;
  favoriteVariant: string;
  preferredTexture: 'Basah (Soft)' | 'Kering (Crisp)';
  impression: string;
  createdAt: string;
}

const STORAGE_KEY = 'culex_bakpia_tasting_notes_v1';

export function CulExExhibitionSection() {
  // Interactive Quiz State
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  // Visitor Tasting Journal (localStorage)
  const [notes, setNotes] = useState<TastingNote[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TastingNote[]) : [];
    } catch {
      return [];
    }
  });
  const [visitorName, setVisitorName] = useState('');
  const [favoriteVariant, setFavoriteVariant] = useState(FLAVOR_VARIANTS[0].name);
  const [preferredTexture, setPreferredTexture] = useState<'Basah (Soft)' | 'Kering (Crisp)'>(
    'Basah (Soft)'
  );
  const [impression, setImpression] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setShowSummary(false);
  };

  const handleSaveNote = (e: FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !impression.trim()) return;

    const newNote: TastingNote = {
      id: `${Date.now()}`,
      visitorName: visitorName.trim(),
      favoriteVariant,
      preferredTexture,
      impression: impression.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setNotes((prev) => [newNote, ...prev]);
    setVisitorName('');
    setImpression('');
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <section id="exhibition" className="py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Pavilion Guide & Live Schedule */}
        <div>
          <div className="max-w-3xl mb-10">
            <p className="text-xs uppercase tracking-[0.18em] text-[#78350F] font-medium mb-2">
              06. Cul.Ex Exhibition Pavilion
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight">
              Experience Bakpia Pathok at Cul.Ex Booth 04
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <figure className="lg:col-span-6 flex flex-col">
              <div className="flex-1 min-h-[280px] overflow-hidden rounded-lg border border-[#D6CEBE] bg-[#F3EFE7]">
                <SafeImage
                  src={IMAGES.pavilion}
                  alt="Cul.Ex museum exhibition display table with bamboo steamer, brass pastry tongs, Bakpia Pathok heritage boxes, and botanical cards"
                  fallbackTitle="Cul.Ex Pavilion Artifact Table"
                  fallbackSubtitle="Fig. 5 · Pavilion Hall B, Booth 04"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#57534E]">
                <span className="font-serif italic text-sm text-[#44403C]">
                  Fig. 5 — Cul.Ex curated exhibition table showcasing woven bamboo steamers, brass tongs, numbered packaging, and botanical ingredient plates.
                </span>
              </figcaption>
            </figure>

            <div className="lg:col-span-6 bg-[#F3EFE7] border border-[#D6CEBE] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#78350F] font-medium mb-4">
                  Daily Program Timetable · Hall B
                </p>
                <div className="divide-y divide-[#D6CEBE]">
                  {CUL_EX_SCHEDULE.map((slot) => (
                    <div key={slot.time} className="py-4 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                        <span className="font-mono font-medium text-[#78350F] tabular-nums">
                          {slot.time}
                        </span>
                        <span>{slot.location}</span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                        {slot.title}
                      </h3>
                      <p className="text-xs text-[#57534E]">Hosted by {slot.host}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#D6CEBE] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
                <span>Complimentary tasting flights served warm every 45 minutes</span>
                <span className="font-mono text-[#1C1917] font-medium">Booth 04</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Cultural Knowledge Check & Visitor Tasting Log */}
        <div className="pt-14 border-t border-[#E2DACB] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 4-Question Cultural Knowledge Check */}
          <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#D6CEBE] rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DACB] pb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#78350F] font-medium">
                  Interactive Knowledge Check
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                  Test Your Cul.Ex Exhibition Notes
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#57534E] tabular-nums">
                  {answeredCount} / {QUIZ_QUESTIONS.length} answered
                </span>
                {answeredCount > 0 && (
                  <button
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] border border-[#D6CEBE] rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              {QUIZ_QUESTIONS.map((q, qIdx) => {
                const chosen = answers[q.id];
                const hasAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <fieldset key={q.id} className="space-y-3 pb-5 border-b border-[#E2DACB] last:border-b-0 last:pb-0">
                    <legend className="text-sm sm:text-base font-medium text-[#1C1917]">
                      <span className="font-mono text-xs text-[#78350F] mr-2 tabular-nums">
                        0{qIdx + 1}.
                      </span>
                      {q.prompt}
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isRightOption = optIdx === q.correctIndex;
                        let styleClass =
                          'bg-[#F3EFE7] border-[#D6CEBE] text-[#292524] hover:border-[#78350F]';

                        if (hasAnswered) {
                          if (isRightOption) {
                            styleClass = 'bg-[#14532D]/10 border-[#14532D] text-[#14532D] font-medium';
                          } else if (isSelected && !isRightOption) {
                            styleClass = 'bg-[#9A3412]/10 border-[#9A3412] text-[#9A3412]';
                          } else {
                            styleClass = 'bg-[#FBF9F5] border-[#E2DACB] text-[#78716C]';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`px-3.5 py-2.5 text-left text-xs sm:text-sm rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] ${styleClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <p
                        className={`text-xs leading-relaxed ${
                          isCorrect ? 'text-[#14532D]' : 'text-[#9A3412]'
                        }`}
                      >
                        <span className="font-semibold">
                          {isCorrect ? 'Correct:' : 'Not quite:'}
                        </span>{' '}
                        {q.explanation}
                      </p>
                    )}
                  </fieldset>
                );
              })}
            </div>

            {answeredCount === QUIZ_QUESTIONS.length && (
              <div className="pt-4 border-t border-[#D6CEBE] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#1C1917]">
                    Completed — <span className="font-mono tabular-nums">{correctCount}</span> of{' '}
                    <span className="font-mono tabular-nums">{QUIZ_QUESTIONS.length}</span> accurate
                  </p>
                  <p className="text-xs text-[#57534E]">
                    Present your completed monograph notes at Booth 04 for a tasting flight card.
                  </p>
                </div>
                {!showSummary && (
                  <button
                    type="button"
                    onClick={() => setShowSummary(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#14532D] text-[#FBF9F5] rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Confirm Completion
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Visitor Tasting Journal (localStorage) */}
          <div className="lg:col-span-5 bg-[#F3EFE7] border border-[#D6CEBE] rounded-lg p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#78350F] font-medium">
                Booth 04 Guestbook
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                Record Your Tasting Impressions
              </h3>
              <p className="text-xs text-[#57534E] mt-1">
                Saved locally in this browser for your Cul.Ex exhibition visit.
              </p>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-4">
              <div>
                <label htmlFor="visitor-name" className="block text-xs font-medium text-[#44403C] mb-1">
                  Visitor Name
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  required
                  maxLength={60}
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="e.g. Rania Pratama"
                  className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#A8A29E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="favorite-variant"
                    className="block text-xs font-medium text-[#44403C] mb-1"
                  >
                    Tasted Variant
                  </label>
                  <select
                    id="favorite-variant"
                    value={favoriteVariant}
                    onChange={(e) => setFavoriteVariant(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
                  >
                    {FLAVOR_VARIANTS.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#44403C] mb-1">
                    Texture Preference
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#EBE6DF] border border-[#D6CEBE] rounded-md">
                    {(['Basah (Soft)', 'Kering (Crisp)'] as const).map((tex) => (
                      <button
                        key={tex}
                        type="button"
                        onClick={() => setPreferredTexture(tex)}
                        className={`px-2 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap truncate ${
                          preferredTexture === tex
                            ? 'bg-[#FBF9F5] text-[#1C1917]'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {tex.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="tasting-note" className="block text-xs font-medium text-[#44403C] mb-1">
                  Aroma & Texture Note
                </label>
                <textarea
                  id="tasting-note"
                  rows={2}
                  required
                  maxLength={180}
                  value={impression}
                  onChange={(e) => setImpression(e.target.value)}
                  placeholder="Warm mung bean paste with crisp toasted outer crust..."
                  className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D6CEBE] rounded-md text-[#1C1917] placeholder:text-[#A8A29E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2.5 text-sm font-medium bg-[#78350F] hover:bg-[#5E280B] text-[#FBF9F5] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F]"
              >
                Save Tasting Note
              </button>
            </form>

            {notes.length > 0 && (
              <div className="pt-4 border-t border-[#D6CEBE] space-y-3">
                <p className="text-xs uppercase tracking-wider text-[#78716C] font-medium">
                  Your Recorded Notes ({notes.length})
                </p>
                <ul className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                  {notes.map((note) => (
                    <li
                      key={note.id}
                      className="p-3 bg-[#FBF9F5] border border-[#E2DACB] rounded-md flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#78716C]">
                          <span className="font-medium text-[#1C1917]">{note.visitorName}</span>
                          <span aria-hidden="true">·</span>
                          <span>{note.preferredTexture}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{note.createdAt}</span>
                        </div>
                        <p className="text-xs font-medium text-[#78350F] truncate">
                          {note.favoriteVariant}
                        </p>
                        <p className="text-xs text-[#44403C] leading-relaxed">{note.impression}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteNote(note.id)}
                        aria-label={`Delete tasting note from ${note.visitorName}`}
                        className="p-1.5 text-[#78716C] hover:text-[#9A3412] shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
