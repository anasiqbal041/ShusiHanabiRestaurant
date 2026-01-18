function TopBar() {
  return (
    <div data-topbar className="fixed top-0 left-0 right-0 z-50 bg-gray-800 dark:bg-gray-900 border-b-0 border-gray-700 dark:border-gray-800">
      <div className="container mx-auto px-3 sm:px-4 py-2 sm:py-2.5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between text-xs sm:text-sm text-gray-300 dark:text-gray-400 gap-2 md:gap-0">
          {/* Left Side - Location */}
          <div className="flex items-start md:items-center space-x-2 w-full md:w-auto">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0 mt-0.5 md:mt-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="break-words leading-tight">53 skyline village , Lime Harbour, E14 9TS</span>
          </div>

          {/* Right Side - Phone & Email */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1.5 sm:gap-4 md:gap-6 w-full md:w-auto">
            <div className="flex items-center space-x-2">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:07757122223" className="hover:text-white transition whitespace-nowrap">07757122223</a>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:sushihanabiltd@gmail.com" className="hover:text-white transition break-all sm:break-normal">sushihanabiltd@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;

