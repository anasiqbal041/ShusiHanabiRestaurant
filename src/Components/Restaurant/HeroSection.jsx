
import { useEffect, useState } from 'react';

function HeroSection() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Slider images - Optimized with smaller sizes for faster loading
  const sliderImages = [
    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=75&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1200&q=75&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=75&auto=format&fit=crop"
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, [sliderImages.length]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderNow = () => {
    const phoneNumber = '447415411233';
    const currentUrl = window.location.origin + window.location.pathname;
    const message = encodeURIComponent(`Hello! I would like to place an order. Please help me.\n\nView menu: ${currentUrl}#menu`);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative min-h-[65vh] sm:min-h-[60vh] md:min-h-[55vh] lg:min-h-[50vh] xl:min-h-[45vh] flex items-center justify-center bg-gray-900 text-white overflow-hidden pt-20 sm:pt-24 md:pt-28 lg:pt-32 pb-6 sm:pb-8 md:pb-10">
      {/* Slider Background Images */}
      {sliderImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500 ${
            index === currentSlide ? 'opacity-30 z-0' : 'opacity-0 z-0'
          }`}
          style={{
            willChange: 'opacity',
            backgroundImage: `url("${image}")`,
            backgroundPosition: 'center center',
            backgroundSize: 'cover',
          }}
        />
      ))}
      <div className="absolute inset-0 bg-black opacity-50 z-0"></div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 text-center w-full">
        <div className="max-w-5xl mx-auto">
          {/* Welcome Text */}
          <p className="text-yellow-400 text-sm sm:text-base md:text-lg lg:text-xl mb-3 sm:mb-3.5 md:mb-4 lg:mb-5 font-serif italic px-2 sm:px-3 md:px-4 font-bold drop-shadow-2xl relative z-20" style={{ 
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.9), 0 0 15px rgba(234, 179, 8, 0.5)',
            color: '#fbbf24',
            WebkitTextStroke: '0.5px rgba(0, 0, 0, 0.3)'
          }}>
            Welcome To Our Restaurant
          </p>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 md:mb-5 lg:mb-6 xl:mb-8 text-white leading-tight px-2 sm:px-3 md:px-4 break-words">
            SUSHI HANABI
          </h1>

          {/* Golden Line with Vertical Bar */}
          <div className="flex items-center justify-center mb-4 sm:mb-5 md:mb-6 lg:mb-8 px-2 sm:px-3 md:px-4">
            <div className="h-px bg-yellow-400 flex-1 max-w-[50px] sm:max-w-[60px] md:max-w-[80px] lg:max-w-[100px] xl:max-w-xs"></div>
            <div className="w-px h-4 sm:h-5 md:h-6 lg:h-8 bg-yellow-400 mx-1.5 sm:mx-2 md:mx-3 lg:mx-4"></div>
            <div className="h-px bg-yellow-400 flex-1 max-w-[50px] sm:max-w-[60px] md:max-w-[80px] lg:max-w-[100px] xl:max-w-xs"></div>
          </div>

          {/* Description */}
          <p className="text-white text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl mb-3 sm:mb-4 md:mb-5 max-w-[95%] sm:max-w-[90%] md:max-w-3xl mx-auto leading-relaxed px-2 sm:px-3 md:px-4">
            Made using only the finest coding & design practices there are, Sushi Hanabi - Restaurant is sure to make a perfect main ingredient for creating an irresistible your restaurant website.
          </p>

          {/* Order Now Button */}
          <button 
            onClick={handleOrderNow}
            className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-3 sm:px-4 md:px-5 lg:px-6 py-1.5 sm:py-2 md:py-2.5 lg:py-3 text-xs sm:text-sm md:text-base lg:text-lg font-semibold hover:bg-yellow-400 hover:text-gray-900 transition duration-300 uppercase tracking-wider mb-2 sm:mb-2.5 md:mb-3"
          >
            Order now
          </button>
        </div>
      </div>

      {/* Slider Navigation Dots */}
      <div className="absolute bottom-2 sm:bottom-2.5 md:bottom-3 lg:bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex space-x-1.5 sm:space-x-2 md:space-x-2.5 lg:space-x-3">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 sm:h-2 md:h-2.5 lg:h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-yellow-400 w-5 sm:w-6 md:w-7 lg:w-8'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75 w-1.5 sm:w-2 md:w-2.5 lg:w-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll to Top Button (Right Side) */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed right-4 md:right-8 bottom-4 md:bottom-8 z-50 bg-gray-800 bg-opacity-80 text-white p-2 md:p-3 rounded-full hover:bg-opacity-100 transition shadow-lg"
          aria-label="Scroll to top"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </section>
  );
}

export default HeroSection;
