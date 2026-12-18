export function Footer() {
  return (
    <footer className="border-t border-[#E2DACB] bg-[#F3EFE7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-serif text-lg font-semibold text-[#1C1917]">
            Cul.Ex — Culture Exploration
          </p>
          <p className="text-xs text-[#57534E]">
            Monograph Exhibition: Bakpia Pathok & Javanese Culinary Acculturation · Yogyakarta Heritage Series
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#57534E]">
          <a href="#top" className="hover:text-[#1C1917] transition-colors">
            Top
          </a>
          <a href="#origins" className="hover:text-[#1C1917] transition-colors">
            Origins
          </a>
          <a href="#anatomy" className="hover:text-[#1C1917] transition-colors">
            Anatomy
          </a>
          <a href="#craft" className="hover:text-[#1C1917] transition-colors">
            Craft
          </a>
          <a href="#houses" className="hover:text-[#1C1917] transition-colors">
            Houses
          </a>
          <a href="#exhibition" className="hover:text-[#1C1917] transition-colors">
            Exhibition
          </a>
        </nav>
      </div>
    </footer>
  );
}
