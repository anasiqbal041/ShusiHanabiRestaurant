function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">SUSHI HANABI</h3>
            <p className="text-gray-400 dark:text-gray-500 mb-4">
              Premium Japanese sushi restaurant serving the finest quality dishes with passion and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/share/1FkDqTkR2m/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 transition">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 dark:text-gray-500">
              <li><a href="/" className="hover:text-red-600 dark:hover:text-red-400 transition">Home</a></li>
              <li><a href="#about" className="hover:text-red-600 dark:hover:text-red-400 transition">About Us</a></li>
              <li><a href="#menu" className="hover:text-red-600 dark:hover:text-red-400 transition">Menu</a></li>
              <li><a href="#special" className="hover:text-red-600 dark:hover:text-red-400 transition">Special Dishes</a></li>
              <li><a href="#reviews" className="hover:text-red-600 dark:hover:text-red-400 transition">Reviews</a></li>
              <li><a href="#contact" className="hover:text-red-600 dark:hover:text-red-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-400 dark:text-gray-500">
              <li className="flex items-start">
                <svg className="w-5 h-5 mr-2 mt-1 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>53 skyline village , Lime Harbour, E14 9TS</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 mr-2 mt-1 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>07757122223</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 mr-2 mt-1 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>sushihanabiltd@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-xl font-bold mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-gray-400 dark:text-gray-500">
              <li className="flex justify-between">
                <span>Monday - Thursday</span>
                <span className="text-red-600 dark:text-red-400">11:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Friday - Saturday</span>
                <span className="text-red-600 dark:text-red-400">11:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-red-600 dark:text-red-400">12:00 - 21:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 dark:border-gray-700 pt-8 mt-8 text-center text-gray-400 dark:text-gray-500">
          <p>&copy; 2026 Sushi Hanabi. All rights reserved.</p>
          <p className="mt-2">Developed by <a href="https://codeovapk.com" target="_blank" rel="noopener noreferrer" className="text-red-600 dark:text-red-400 font-semibold hover:text-red-500 dark:hover:text-red-300 transition">Codeova</a></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

