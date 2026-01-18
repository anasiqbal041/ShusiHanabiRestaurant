function SpecialSection() {
  const handleOrderNow = (dishName, dishId) => {
    const phoneNumber = '447415411233';
    const currentUrl = window.location.origin + window.location.pathname;
    const itemLink = `${currentUrl}#special-item-${dishId}`;
    const message = encodeURIComponent(`Hello! I would like to order: ${dishName}. Please help me.\n\nView item: ${itemLink}`);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const specialDishes = [
    {
      id: 1,
      name: "Jumbo Roll",
      title: "Chef's Special",
      description: "Extra large sushi roll with premium ingredients, beautifully crafted",
      price: "£10.99",
      image: "/images/Hanabi Special (5 Pcs).jpeg"
    },
    {
      id: 2,
      name: "Red Dragon",
      title: "Weekend Special",
      description: "Spicy tuna and eel roll topped with avocado and special sauce",
      price: "£11.50",
      image: "/images/rainbow roll.jpeg"
    },
    {
      id: 3,
      name: "Ebi Panko Roll",
      title: "Premium Choice",
      description: "Crispy panko-breaded shrimp roll with special sauce and fresh vegetables",
      price: "£10.99",
      image: "/images/ebi panko roll.jpeg"
    }
  ];

  return (
    <section id="special" className="py-12 md:py-20 bg-gradient-to-br from-red-900 via-red-800 to-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Chef <span className="text-red-400">Special</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Don't miss our chef's special selections for today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {specialDishes.map((dish, index) => (
            <div
              key={dish.id}
              id={`special-item-${dish.id}`}
              className="bg-white rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300 scroll-mt-20"
            >
              <div className="relative h-32 sm:h-36 md:h-40 lg:h-44 overflow-hidden bg-gray-100 flex items-center justify-center">
                <img
                  src={dish.image}
                  alt={`${dish.name} - ${dish.description} - £${dish.price} - Chef Special - Sushi Hanabi London`}
                  title={`${dish.name} - Chef Special - Order Now`}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full font-bold">
                  {dish.title}
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                <h3 className="text-2xl font-bold mb-2">{dish.name}</h3>
                {dish.price && dish.price.trim() !== "" && (
                  <div className="text-red-600 dark:text-red-400 text-xl font-bold mb-2">{dish.price}</div>
                )}
                <p className="text-gray-600 dark:text-gray-300 mb-4">{dish.description}</p>
                <button 
                  onClick={() => handleOrderNow(dish.name, dish.id)}
                  className="bg-red-600 dark:bg-red-500 text-white px-6 py-2 rounded-full hover:bg-red-700 dark:hover:bg-red-600 transition"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SpecialSection;

