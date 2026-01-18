import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";
import MenuSection from "../Components/Restaurant/MenuSection";

function Menu() {
  return (
    <>
      <Helmet>
        <title>Menu - Sushi, Sashimi, Bento Boxes | Sushi Hanabi London</title>
        <meta name="description" content="Browse our extensive menu featuring fresh sushi, sashimi, bento boxes, uramaki rolls, nigiri, temaki, and more. Premium Japanese cuisine in London. Order online or visit us." />
        <meta name="keywords" content="sushi menu, japanese menu, sashimi menu, bento box menu, sushi rolls, nigiri, temaki, london sushi menu" />
        <link rel="canonical" href="https://sushihanabi.uk/menu" />
        <meta property="og:title" content="Menu - Sushi Hanabi Restaurant | London" />
        <meta property="og:description" content="Browse our extensive menu featuring fresh sushi, sashimi, bento boxes, and more. Premium Japanese cuisine in London." />
        <meta property="og:url" content="https://sushihanabi.uk/menu" />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <TopBar />
      <Header />
      
      {/* Menu Page Hero */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center bg-gray-900 dark:bg-black text-white pt-24 md:pt-32 pb-12 md:pb-20">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1920&q=80")`,
            opacity: 0.2
          }}
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 md:mb-6 uppercase tracking-wider">
            MENU
          </h1>
          
          {/* Breadcrumbs */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-300">
            <Link to="/" className="hover:text-yellow-400 transition">HOME</Link>
            <span>-</span>
            <span className="text-yellow-400">MENU</span>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-4 md:right-8 bottom-4 md:bottom-8 z-50 bg-gray-800 bg-opacity-80 text-white p-2 md:p-3 rounded-full hover:bg-opacity-100 transition shadow-lg"
          aria-label="Scroll to top"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </section>

      {/* Menu Content */}
      <div className="pt-0 -mt-10">
        <MenuSection />
      </div>
    </>
  );
}

export default Menu;

