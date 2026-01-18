import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { Store } from '../../Utils/Store';

function Header() {
  const { state, dispatch } = useContext(Store);
  const { darkMode } = state;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const [mobileMenuDropdownOpen, setMobileMenuDropdownOpen] = useState(false);
  const [aboutUsDropdownOpen, setAboutUsDropdownOpen] = useState(false);
  const [mobileAboutUsDropdownOpen, setMobileAboutUsDropdownOpen] = useState(false);
  const [topBarHeight, setTopBarHeight] = useState(40);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateTopBarHeight = () => {
      const topBar = document.querySelector('[data-topbar]');
      if (topBar) {
        const height = topBar.getBoundingClientRect().height;
        setTopBarHeight(height);
      }
    };
    
    // Initial calculation
    updateTopBarHeight();
    
    // Update on resize
    window.addEventListener('resize', updateTopBarHeight);
    
    // Update after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(updateTopBarHeight, 100);
    
    return () => {
      window.removeEventListener('resize', updateTopBarHeight);
      clearTimeout(timeoutId);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleDarkMode = () => {
    dispatch({ type: 'ToggleDarkMode' });
  };

  return (
    <header 
      className={`fixed left-0 right-0 z-40 transition-all duration-300 border-t-0 ${
        isScrolled 
          ? 'bg-white dark:bg-gray-900 shadow-md' 
          : 'bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95'
      }`}
      style={{ top: `${topBarHeight}px`, marginTop: 0, paddingTop: 0 }}
    >
      <nav className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Logo with Image */}
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="/sushilogo.png" 
              alt="Sushi Hanabi - Premium Japanese Sushi Restaurant Logo" 
              title="Sushi Hanabi Restaurant"
              className="w-12 h-12 md:w-16 md:h-16 object-contain"
              loading="eager"
            />
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white leading-tight">SUSHI</span>
              <span className="text-xs md:text-sm text-gray-600 dark:text-gray-300 font-medium tracking-wider">HANABI</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="flex items-center text-gray-800 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 font-medium transition">
              <span>Home</span>
            </Link>
            <div 
              className="relative"
              onMouseEnter={() => setMenuDropdownOpen(true)}
              onMouseLeave={() => setMenuDropdownOpen(false)}
            >
              <a href="/menu" className="flex items-center text-gray-800 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 font-medium transition space-x-1 py-2">
                <span>Menu</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${menuDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              {/* Menu Dropdown */}
              {menuDropdownOpen && (
                <div className="absolute top-full left-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl min-w-[200px] py-2 z-50" style={{ marginTop: '0px' }}>
                  <Link 
                    to="/menu" 
                    onClick={() => setMenuDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Menu classic
                  </Link>
                  <Link 
                    to="/menu-fullwidth" 
                    onClick={() => setMenuDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Full Width
                  </Link>
                  <Link 
                    to="/menu-tabs" 
                    onClick={() => setMenuDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Menu Tabs
                  </Link>
                  <Link 
                    to="/menu-sidebar" 
                    onClick={() => setMenuDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Menu Sidebar
                  </Link>
                </div>
              )}
            </div>
            <div 
              className="relative"
              onMouseEnter={() => setAboutUsDropdownOpen(true)}
              onMouseLeave={() => setAboutUsDropdownOpen(false)}
            >
              <Link to="/about" className="flex items-center text-gray-800 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 font-medium transition space-x-1 py-2">
                <span>About Us</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${aboutUsDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              {/* About Us Dropdown */}
              {aboutUsDropdownOpen && (
                <div className="absolute top-full left-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl min-w-[200px] py-2 z-50" style={{ marginTop: '0px' }}>
                  <Link 
                    to="/about" 
                    onClick={() => setAboutUsDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    About Us
                  </Link>
                  <Link 
                    to="/our-story" 
                    onClick={() => setAboutUsDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Our Story
                  </Link>
                  <Link 
                    to="/our-team" 
                    onClick={() => setAboutUsDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Our Team
                  </Link>
                  <Link 
                    to="/gallery" 
                    onClick={() => setAboutUsDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Gallery
                  </Link>
                  <Link 
                    to="/testimonials" 
                    onClick={() => setAboutUsDropdownOpen(false)}
                    className="block px-6 py-3 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                  >
                    Testimonials
                  </Link>
                </div>
              )}
            </div>
            <Link to="/contact" className="flex items-center text-gray-800 dark:text-gray-200 hover:text-red-600 dark:hover:text-red-400 font-medium transition">
              <span>Contact</span>
            </Link>
            <a 
              href="/menudownload/menu.pdf" 
              download
              className="flex items-center bg-yellow-400 text-gray-900 hover:bg-yellow-500 font-medium transition px-4 py-2 rounded"
            >
              <span>Download Menu</span>
            </a>
            
            {/* Social Media Icons */}
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-300 dark:border-gray-600">
              {/* Dark/Light Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="text-gray-600 hover:text-red-600 transition dark:text-gray-300 dark:hover:text-red-400"
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                title={darkMode ? "Light Mode" : "Dark Mode"}
              >
                {darkMode ? (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
              <a href="https://www.facebook.com/share/1FkDqTkR2m/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-800 dark:text-gray-200 z-50"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <>
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
              onClick={closeMenu}
            ></div>
            <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-900 z-50 md:hidden border-t border-gray-200 dark:border-gray-700 shadow-lg">
              <div className="flex flex-col py-4">
                <Link 
                  to="/" 
                  onClick={closeMenu}
                  className="flex items-center justify-between px-6 py-4 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition border-b border-gray-200 dark:border-gray-700"
                >
                  <span>Home</span>
                </Link>
                <div className="border-b border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setMobileMenuDropdownOpen(!mobileMenuDropdownOpen)}
                    className="flex items-center justify-between w-full px-6 py-4 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                  >
                    <span>Menu</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-200 ${mobileMenuDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {/* Mobile Menu Dropdown */}
                  {mobileMenuDropdownOpen && (
                    <div className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                      <Link 
                        to="/menu" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Menu classic
                      </Link>
                      <Link 
                        to="/menu-fullwidth" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Full Width
                      </Link>
                      <Link 
                        to="/menu-tabs" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Menu Tabs
                      </Link>
                      <Link 
                        to="/menu-sidebar" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Menu Sidebar
                      </Link>
                    </div>
                  )}
                </div>
                <div className="border-b border-gray-200 dark:border-gray-700">
                  <button
                    onClick={() => setMobileAboutUsDropdownOpen(!mobileAboutUsDropdownOpen)}
                    className="flex items-center justify-between w-full px-6 py-4 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                  >
                    <span>About Us</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-200 ${mobileAboutUsDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {/* Mobile About Us Dropdown */}
                  {mobileAboutUsDropdownOpen && (
                    <div className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                      <Link 
                        to="/about" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        About Us
                      </Link>
                      <Link 
                        to="/our-story" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Our Story
                      </Link>
                      <Link 
                        to="/our-team" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Our Team
                      </Link>
                      <Link 
                        to="/gallery" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Gallery
                      </Link>
                      <Link 
                        to="/testimonials" 
                        onClick={closeMenu}
                        className="block px-8 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        Testimonials
                      </Link>
                    </div>
                  )}
                </div>
                <Link 
                  to="/contact" 
                  onClick={closeMenu}
                  className="flex items-center justify-between px-6 py-4 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition border-b border-gray-200 dark:border-gray-700"
                >
                  <span>Contact</span>
                </Link>
                <a 
                  href="/menudownload/menu.pdf" 
                  download
                  onClick={closeMenu}
                  className="flex items-center justify-between px-6 py-4 bg-yellow-400 text-gray-900 hover:bg-yellow-500 font-medium transition border-b border-gray-200"
                >
                  <span>Download Menu</span>
                </a>
                
                {/* Social Media Icons in Mobile Menu */}
                <div className="flex items-center justify-center space-x-6 px-6 py-4 border-t border-gray-200 dark:border-gray-700">
                  {/* Dark/Light Mode Toggle in Mobile Menu */}
                  <button
                    onClick={() => { toggleDarkMode(); closeMenu(); }}
                    className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition"
                    aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                    title={darkMode ? "Light Mode" : "Dark Mode"}
                  >
                    {darkMode ? (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    ) : (
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                    )}
                  </button>
                  <a href="https://www.facebook.com/share/1FkDqTkR2m/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition" onClick={closeMenu}>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
