import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '#origins', label: 'Origins' },
  { href: '#anatomy', label: 'Anatomy' },
  { href: '#craft', label: 'Craft' },
  { href: '#houses', label: 'Houses' },
  { href: '#exhibition', label: 'Exhibition' },
];

export function TopBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E2DACB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] rounded-sm"
        >
          Cul.Ex
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1C1917] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] rounded-sm py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#exhibition"
            className="px-4 py-2 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#78350F] hover:bg-[#5E280B] transition-colors rounded-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78350F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]"
          >
            Booth Guide
          </a>
        </div>
      </div>

      <div className="h-[2px] w-full bg-[#EBE6DF]" aria-hidden="true">
        <div
          className="h-full bg-[#78350F] transition-[transform] duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
    </header>
  );
}
