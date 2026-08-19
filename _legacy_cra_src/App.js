import ToastContainers from "./Utils/ToastContainer";
import PageNotFound404 from "./Errors/PageNotFound404";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Base from "./Pages/Base";
import './App.css';
import { useContext, useEffect, Suspense, lazy } from "react";
import { Store } from "./Utils/Store";

// Lazy load components for code splitting
const Home = lazy(() => import("./Pages/Home"));
const Menu = lazy(() => import("./Pages/Menu"));
const MenuTabs = lazy(() => import("./Pages/MenuTabs"));
const MenuSidebar = lazy(() => import("./Pages/MenuSidebar"));
const AboutUs = lazy(() => import("./Pages/AboutUs"));
const OurStory = lazy(() => import("./Pages/OurStory"));
const OurTeam = lazy(() => import("./Pages/OurTeam"));
const Gallery = lazy(() => import("./Pages/Gallery"));
const Testimonials = lazy(() => import("./Pages/Testimonials"));
const Contact = lazy(() => import("./Pages/Contact"));
const Cart = lazy(() => import("./Pages/Cart"));
const Checkout = lazy(() => import("./Pages/Checkout"));
const OrderSuccess = lazy(() => import("./Pages/OrderSuccess"));
const OrderCancel = lazy(() => import("./Pages/OrderCancel"));
const PrivacyPolicy = lazy(() => import("./Pages/PrivacyPolicy"));
const CookiePolicy = lazy(() => import("./Pages/CookiePolicy"));
const TermsOfService = lazy(() => import("./Pages/TermsOfService"));

// Loading component with logo
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
    <div className="text-center">
      <div className="inline-block animate-spin">
        <img 
          src="/sushilogo.png" 
          alt="Sushi Hanabi Logo" 
          className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-contain"
        />
      </div>
      <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm sm:text-base">Loading...</p>
    </div>
  </div>
);


function AppContent() {
  const { state } = useContext(Store);
  const { darkMode } = state;

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <>
      <BrowserRouter>

        {/* ToastContainer */}
        <ToastContainers />

        {/* Routes */}
        <Base>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/menu-fullwidth" element={<Menu />} />
              <Route path="/menu-tabs" element={<MenuTabs />} />
              <Route path="/menu-sidebar" element={<MenuSidebar />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/our-story" element={<OurStory />} />
              <Route path="/our-team" element={<OurTeam />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/order-cancel" element={<OrderCancel />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/cookie-policy" element={<CookiePolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="*" element={<PageNotFound404 />} />
            </Routes>
          </Suspense>
        </Base>

      </BrowserRouter>
    </>
  );
}

function App() {
  return <AppContent />;
}

export default App;
