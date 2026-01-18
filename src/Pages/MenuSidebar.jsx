import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useState } from 'react';
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";

function MenuSidebar() {
  const [activeCategory, setActiveCategory] = useState('starters');

  const handleOrderNow = (itemName, itemId, categoryId) => {
    const phoneNumber = '447415411233';
    const currentUrl = window.location.origin + window.location.pathname;
    const itemLink = `${currentUrl}#${categoryId}-item-${itemId}`;
    const message = encodeURIComponent(`Hello! I would like to order: ${itemName}. Please help me.\n\nView item: ${itemLink}`);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const menuCategories = [
    {
      id: 'starters',
      title: 'Starters Items',
      items: [
        { id: 1, name: "Edamame", description: "Lightly salted young soybean pods.", price: "£4.99", image: "/images/edamame.jpeg" },
        { id: 2, name: "Curry", description: "Japanese curry with potatoes and carrots.", price: "£3.99", image: "/images/curry.jpeg" },
        { id: 3, name: "Miso Soup", description: "Classic miso soup with soft tofu and wakame seaweed.", price: "£3.99", image: "/images/misco soup.jpeg" },
        { id: 4, name: "Vegetable Gyoza", description: "Crispy, deep fried vegetable dumplings.", price: "£5.99", image: "/images/vegetable gyoza.jpeg" },
        { id: 5, name: "Prawn Tempura (5 Pcs)", description: "Battered and deep fried prawns served with sea salt sauce.", price: "£10.50", image: "/images/prawan tempura 5 pieces.jpeg" },
        { id: 6, name: "Shrimp Gyoza", description: "Crispy gyoza pieces filled with shrimp and vegetable.", price: "£6.99", image: "/images/vegetable gyoza.jpeg" }
      ]
    },
    {
      id: 'bento',
      title: 'Bento Boxes',
      items: [
        { id: 1, name: "Karega Bento", description: "Japanese style deep fried chicken serve with miso soup, pickle, rice and salad.", price: "£11.99", image: "/images/Karega Bento.jpeg" },
        { id: 2, name: "Katsu-Curry Rice", description: "Japanese style deep fried chicken serve with Japanese traditional curry on top of sticky rice.", price: "£12.50", image: "/images/kastu curry rice.jpeg" },
        { id: 3, name: "Prawn Katsu-Curry", description: "Japanese style deep fried prawn serve with Japanese traditional curry on top of sticky rice.", price: "£11.99", image: "/images/prawn kastu curry.jpeg" }
      ]
    },
    {
      id: 'uramaki',
      title: 'Uramaki Rolls (8 pieces)',
      items: [
        { id: 1, name: "California", description: "Classic roll filled with crab stick, cucumber, and ripe avocado, wrapped in sushi rice and topped with creamy mayo, flying fish roe, and toasted sesame seeds.", price: "£10.99", image: "/images/california.jpeg" },
        { id: 2, name: "Rainbow Roll", description: "Cucumber, avocado, kanpyo, takuan, green salad wrapped in sushi rice topped with tuna, salmon, Japanese shiso leaf, flying fish roe.", price: "£13.50", image: "/images/rainbow roll.jpeg" },
        { id: 3, name: "Salmon Avocado", description: "Fresh Scottish salmon and creamy ripe avocado rolled in sushi rice, topped with toasted sesame seeds.", price: "£11.50", image: "/images/Salmon avocado.jpeg" },
        { id: 4, name: "Spicy Tuna", description: "Fresh yellowfin tuna wrapped in sushi rice, topped with homemade chili sauce, spring onion, spicy mayo, and shichimi pepper.", price: "£11.99", image: "/images/spicy tuna.jpeg" },
        { id: 5, name: "Green Veg Roll", description: "Cucumber, avocado, kanpyo, takuan, green salad coated with sesame seeds.", price: "£8.99", image: "/images/avocado Maki.jpeg" }
      ]
    },
    {
      id: 'crunch-uramaki',
      title: 'Crunch Uramaki',
      items: [
        { id: 1, name: "Crunchy Spicy Tuna", description: "Spicy tuna roll with tempura crunch", price: "£11.50", image: "/images/tuna crunch.jpeg" },
        { id: 2, name: "Crunchy Salmon", description: "Salmon roll with tempura crunch", price: "£11.00", image: "/images/Salmon avocado.jpeg" },
        { id: 3, name: "Crunchy Eel", description: "Eel roll with tempura crunch", price: "£12.50", image: "/images/rainbow roll.jpeg" },
        { id: 4, name: "Crunchy Shrimp", description: "Shrimp roll with tempura crunch", price: "£11.00", image: "/images/prawn crispy crunch.jpeg" }
      ]
    },
    {
      id: 'maki-hosomaki',
      title: 'Maki / Hosomaki Rolls',
      items: [
        { id: 1, name: "Salmon Maki", description: "Sliced salmon & rice wrapped in nori. Served with ginger & wasabi.", price: "£5.99", image: "/images/salmon maki.jpeg" },
        { id: 2, name: "Eel Maki", description: "Nori-wrapped eel maki with sushi rice, drizzled with unagi sauce and sesame seeds.", price: "£5.99", image: "/images/eel maki.jpeg" },
        { id: 3, name: "Avocado Maki", description: "Avocado-filled hosomaki rolled with sushi rice and nori seaweed.", price: "£5.50", image: "/images/avocado Maki.jpeg" },
        { id: 4, name: "Salmon Avocado Maki", description: "Salmon and avocado wrapped in nori seaweed and rolled in sushi rice.", price: "£5.99", image: "/images/salmon maki.jpeg" },
        { id: 5, name: "Tuna Maki", description: "Sliced tuna & rice wrapped in nori. Served with ginger & wasabi.", price: "£5.99", image: "/images/tuna nigiri akami.jpeg" },
        { id: 6, name: "Tuna and Cucumber Maki", description: "Tuna and cucumber rolled with rice in nori seaweed.", price: "£5.99", image: "/images/tuna nigiri akami.jpeg" },
        { id: 7, name: "Cucumber Maki", description: "Cucumber & sushi rice wrapped in nori.", price: "£5.50", image: "/images/avocado Maki.jpeg" }
      ]
    },
    {
      id: 'nigiri',
      title: 'Nigiri (2 Pcs)',
      items: [
        { id: 1, name: "Salmon Nigiri (Sake)", description: "Sliced salmon on seasoned sushi rice. 2 pcs.", price: "£4.99", image: "/images/salmon nigiri sake.jpeg" },
        { id: 2, name: "Tuna Nigiri (Akami)", description: "Two pieces of akami tuna nigiri: lean tuna over sushi rice.", price: "£5.50", image: "/images/tuna nigiri akami.jpeg" },
        { id: 3, name: "Sushi Prawn Nigiri", description: "Two pieces of nigiri with tail-on prawn over seasoned sushi rice.", price: "£5.50", image: "/images/sushi prawn nigiri.jpeg" },
        { id: 4, name: "Scallop Nigiri (Hotate)", description: "2 pieces of hotate scallop on seasoned sushi rice.", price: "£5.99", image: "/images/scallop nigiri hotate.jpeg" },
        { id: 5, name: "Grilled Eel Nigiri (Unagi)", description: "Two pieces of grilled eel nigiri, glazed with eel sauce and bound with nori over seasoned sushi rice.", price: "£5.99", image: "/images/grilled eel nigiri unagi.jpeg" },
        { id: 6, name: "Sweet Shrimp Nigiri (Ama Ebi)", description: "Sweet shrimp (ama ebi) on sushi rice, 2 pieces.", price: "£5.50", image: "/images/sweetShrimp nigiri (Ama ebi).jpeg" }
      ]
    },
    {
      id: 'sashimi',
      title: 'Sashimi (3 Pcs)',
      items: [
        { id: 1, name: "Salmon Sashimi (Sake)", description: "3 pcs thinly sliced salmon sashimi (sake).", price: "£5.99", image: "/images/Salmon Sashimi Sake.jpeg" },
        { id: 2, name: "Grilled Eel Sashimi (Unagi)", description: "Grilled unagi sashimi, 3 pieces, garnished with sesame seeds and shiso.", price: "£5.99", image: "/images/grilled eel sashimi unagi.jpeg" },
        { id: 3, name: "Tuna Sashimi (Akami)", description: "3 pieces of lean tuna sashimi (akami), garnished with shiso leaf.", price: "£6.50", image: "/images/tuna sahshimi akami.jpeg" },
        { id: 4, name: "Scallop Sashimi (Hotate)", description: "3 pieces of hotate (scallop) sashimi, thinly sliced.", price: "£6.50", image: "/images/scallop sahshimi (hotate).jpeg" },
        { id: 5, name: "3 Sashimi Set (9 Pcs)", description: "Assorted sashimi: 3 pcs each of salmon, tuna and white fish (9 pcs).", price: "£16.50", image: "/images/three sahshimi set 9 pieces.jpeg" }
      ]
    },
    {
      id: 'temaki',
      title: 'Temaki',
      items: [
        { id: 1, name: "Salmon Temaki (Sake)", description: "Sliced salmon & rice wrapped in nori. Served with ginger & wasabi.", price: "£4.99", image: "/images/salmon temaki sake.jpeg" },
        { id: 2, name: "Grilled Eel Temaki (Unagi)", description: "Grilled eel with sushi rice wrapped in crisp nori, finished with eel sauce. Served with ginger & wasabi.", price: "£5.99", image: "/images/salmon temaki sake.jpeg" },
        { id: 3, name: "Tuna Temaki (Akami)", description: "Nori hand roll with sushi rice and tuna (akami). Served with ginger & wasabi.", price: "£5.50", image: "/images/tuna temaki (akami).jpeg" }
      ]
    },
    {
      id: 'don',
      title: 'Don',
      items: [
        { id: 1, name: "Salmon Don", description: "Salmon, fresh, raw Atlantic Scottish salmon, delicately placed over seasoned sushi rice, accompanied by chopped cucumber, takuan, flying fish roe, shiso leaf, ginger, wasabi.", price: "£14.50", image: "/images/salmon don.jpeg" },
        { id: 2, name: "Bara Chirashi Don", description: "Sushi rice bowl topped with mixed diced fish, cucumber and takuan flying fish roe, shiso leaf, ginger, wasabi.", price: "£15.99", image: "/images/bara chirashi don.jpeg" },
        { id: 3, name: "Unagi Don", description: "A flavorful grilled eel fillet, glazed with rich, sweet eel sauce and served over a bed of rice, accompanied by pickled ginger.", price: "£14.50", image: "/images/Unagi Don.jpeg" }
      ]
    },
    {
      id: 'futo-maki',
      title: 'Futo Maki Large Rolls',
      items: [
        { id: 1, name: "Soft Shell Crab Roll (6 Pcs)", description: "Crispy tempura soft shell crab wrapped in sushi rice with fresh cucumber, ripe avocado, and pickled radish, topped with spicy mayo, unagi sauce, tobiko and spring onion.", price: "£12.50", image: "/images/soft shell crab roll6 pieces.jpeg" },
        { id: 2, name: "Hanabi Special (5 Pcs)", description: "Avocado, takuan, cucumber, kanpyo, unagi, prawn and crab sticks served with spicy mayo, unagi sauce, tobiko and spring onion.", price: "£15.50", image: "/images/Hanabi Special (5 Pcs).jpeg" }
      ]
    },
    {
      id: 'set-menu',
      title: 'Set Menu',
      items: [
        { id: 1, name: "Salmon Set", description: "Salmon nigiri 6 pieces and salmon Maki 4 pieces.", price: "£12.00", image: "/images/salmon set.webp" },
        { id: 2, name: "Salmon Tuna Set", description: "(3 Pcs) salmon nigiri (3 Pcs) tuna nigiri and (4 pcs) Maki.", price: "£12.50", image: "/images/salmon tuna set.jpeg" },
        { id: 3, name: "6 Nigiri Sushi Set", description: "6 nigiri sushi set includes salmon, tuna, heramasa, sushi prawn, grilled eel salmon roe or scallop served with sushi ginger and wasabi.", price: "£15.50", image: "/images/6 nagiri sushi set.jpeg" },
        { id: 4, name: "Maki Ura Platter 24 Pieces", description: "Salmon avocado, uramaki 8 pieces, jumbo roll 8 pieces and prawn tempura roll 8 pieces.", price: "£31.99", image: "/images/maki Ura platter 24 pieces.jpeg" }
      ]
    },
    {
      id: 'drinks',
      title: 'Drinks',
      items: [
        { id: 1, name: "Diet Coke", description: "Refreshing and crisp, perfect for a light, bubbly beverage choice.", price: "£1.99", image: "/images/Diet coke.jpeg" },
        { id: 2, name: "Sprite", description: "", price: "£1.99", image: "/images/spirit.jpeg" },
        { id: 3, name: "Vivat spring water", description: "", price: "£1.99", image: "/images/Vivat spring water.jpeg" },
        { id: 4, name: "Coca Cola", description: "Refreshing and classic soft drink, perfect for pairing with your favorite sushi dishes.", price: "£1.99", image: "/images/coca Cola.jpeg" },
        { id: 5, name: "Coca Cola zero suger", description: "", price: "£1.99", image: "/images/coca cola zero sugar.jpeg" },
        { id: 6, name: "Vita Coco water", description: "", price: "£2.50", image: "/images/vita coco water.jpeg" }
      ]
    }
  ];

  const activeCategoryData = menuCategories.find(cat => cat.id === activeCategory) || menuCategories[0];

  return (
    <>
      <Helmet>
        <title>Menu Sidebar - Browse Menu with Sidebar Navigation | Sushi Hanabi</title>
        <meta name="description" content="Browse our menu with sidebar navigation. Easy category selection for starters, bento boxes, sushi rolls, sashimi, and more at Sushi Hanabi restaurant in London." />
        <meta name="keywords" content="sushi menu sidebar, menu navigation, japanese menu london" />
        <link rel="canonical" href="https://sushihanabi.uk/menu-sidebar" />
        <meta property="og:title" content="Menu Sidebar - Sushi Hanabi Restaurant" />
        <meta property="og:url" content="https://sushihanabi.uk/menu-sidebar" />
      </Helmet>
      
      <TopBar />
      <Header />
      
      {/* Menu Page Hero */}
      <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center bg-gray-900 dark:bg-black text-white pt-24 md:pt-32 pb-12 md:pb-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1920&q=80")`,
            opacity: 0.2
          }}
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 uppercase tracking-wider">
            MENU SIDEBAR
          </h1>
          
          {/* Breadcrumbs */}
          <div className="flex items-center justify-center space-x-2 text-sm md:text-base text-gray-300">
            <Link to="/" className="hover:text-yellow-400 transition">HOME</Link>
            <span>-</span>
            <Link to="/menu" className="hover:text-yellow-400 transition">MENU</Link>
            <span>-</span>
            <span className="text-yellow-400">MENU SIDEBAR</span>
          </div>
        </div>
      </section>

      {/* Menu Content with Sidebar */}
      <section className="py-8 sm:py-12 md:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="flex flex-row gap-3 sm:gap-4 md:gap-6 lg:gap-12">
            {/* Sidebar Navigation - Fixed on left side for mobile and desktop */}
            <aside className="w-32 sm:w-36 md:w-48 lg:w-64 flex-shrink-0">
              {/* Sidebar - Always visible on side */}
              <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg rounded-xl sm:rounded-2xl shadow-xl p-2 sm:p-3 md:p-4 sticky top-20 sm:top-24 h-[calc(100vh-6rem)] sm:h-[calc(100vh-8rem)] overflow-y-auto scrollbar-hide">
                <h3 className="text-xs sm:text-sm md:text-lg lg:text-xl font-bold text-gray-800 dark:text-white mb-2 sm:mb-3 md:mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
                  Categories
                </h3>
                <nav className="space-y-1 sm:space-y-1.5 md:space-y-2">
                  {menuCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full text-left px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 md:py-3 rounded-lg sm:rounded-xl font-semibold text-[10px] sm:text-xs md:text-sm transition-all duration-300 ${
                        activeCategory === category.id
                          ? 'bg-gradient-to-r from-red-600 to-red-700 dark:from-red-500 dark:to-red-600 text-white shadow-lg transform scale-105'
                          : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="line-clamp-2">{category.title}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
                  {activeCategoryData.title}
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-red-600 dark:via-red-400 to-transparent mx-auto"></div>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                {activeCategoryData.items.map((item) => (
                  <div
                    key={item.id}
                    id={`${activeCategoryData.id}-item-${item.id}`}
                    className="group relative scroll-mt-20"
                  >
                    {/* 3D Card */}
                    <div className="relative h-full flex flex-col bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg rounded-3xl overflow-hidden transform transition-all duration-700 hover:scale-[1.03] hover:-translate-y-4"
                      style={{
                        boxShadow: `
                          0 25px 50px -12px rgba(0, 0, 0, 0.25),
                          0 0 0 1px rgba(255, 255, 255, 0.1),
                          inset 0 1px 0 rgba(255, 255, 255, 0.1)
                        `,
                      }}
                    >
                      {/* Image Container */}
                      <div className="relative h-32 sm:h-36 md:h-40 lg:h-44 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex-shrink-0 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={`${item.name} - ${item.description} - £${item.price} - Sushi Hanabi London`}
                          title={`${item.name} - Order Now`}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                          onError={(e) => {
                            e.target.src = "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400";
                          }}
                        />
                        {/* Price Badge */}
                        <div className="absolute top-3 right-3 bg-gradient-to-br from-red-600 via-red-700 to-red-800 dark:from-red-500 dark:via-red-600 dark:to-red-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-2xl transform group-hover:scale-110 transition-transform duration-300 z-10">
                          {item.price}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 bg-gradient-to-b from-white/95 to-white/85 dark:from-gray-900/95 dark:to-gray-900/85 backdrop-blur-sm flex flex-col flex-grow">
                        <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300">
                          {item.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-5 line-clamp-2 leading-relaxed flex-grow">
                          {item.description}
                        </p>
                        <button 
                          onClick={() => handleOrderNow(item.name, item.id, activeCategoryData.id)}
                          className="w-full bg-gradient-to-r from-red-600 via-red-700 to-red-800 dark:from-red-500 dark:via-red-600 dark:to-red-700 text-white px-4 py-3.5 rounded-xl hover:from-red-700 hover:via-red-800 hover:to-red-900 dark:hover:from-red-600 dark:hover:via-red-700 dark:hover:to-red-800 transition-all duration-300 font-semibold text-sm flex items-center justify-center gap-2 group/btn shadow-xl hover:shadow-2xl transform hover:scale-105 mt-auto"
                        >
                          <span>Order Now</span>
                          <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default MenuSidebar;

