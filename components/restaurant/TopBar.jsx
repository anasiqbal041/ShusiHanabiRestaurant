'use client';
function TopBar() {
  return (
    <div data-topbar className="bg-[#1a1512]">
      <div className="container mx-auto px-3 sm:px-4 py-1.5 sm:py-2">
        <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs text-white/80">
          <a
            href="https://maps.google.com/?q=123+Meridian+Place+London+E14+9FF"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 min-w-0 hover:text-brand-gold transition"
          >
            <svg className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">
              <span className="sm:hidden">Meridian Place, E14</span>
              <span className="hidden sm:inline">123 Meridian Place, London E14 9FF</span>
            </span>
          </a>

          <div className="flex items-center gap-2.5 sm:gap-5 flex-shrink-0">
            <a href="tel:02079877621" className="hover:text-brand-gold transition whitespace-nowrap font-medium">
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">020 7987 7621</span>
            </a>
            <a
              href="mailto:sushihanabiltd@gmail.com"
              className="hidden md:inline hover:text-brand-gold transition"
            >
              sushihanabiltd@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
