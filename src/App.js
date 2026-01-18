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
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {/* Web Routes */}
            <Route path='/' element={<Base><Home/></Base>} />
            <Route path='/menu' element={<Base><Menu/></Base>} />
            <Route path='/menu-fullwidth' element={<Base><Menu/></Base>} />
            <Route path='/menu-tabs' element={<Base><MenuTabs/></Base>} />
            <Route path='/menu-sidebar' element={<Base><MenuSidebar/></Base>} />
            
            {/* About Us Pages */}
            <Route path='/about' element={<Base><AboutUs/></Base>} />
            <Route path='/our-story' element={<Base><OurStory/></Base>} />
            <Route path='/our-team' element={<Base><OurTeam/></Base>} />
            <Route path='/gallery' element={<Base><Gallery/></Base>} />
            <Route path='/testimonials' element={<Base><Testimonials/></Base>} />
            <Route path='/contact' element={<Base><Contact/></Base>} />

            <Route path='*' element={<PageNotFound404 />} />
          </Routes>
        </Suspense>

      </BrowserRouter>
    </>
  );
}

function App() {
  return <AppContent />;
}

export default App;
