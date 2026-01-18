import { Helmet } from "react-helmet-async";
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";

function OurTeam() {
  const teamMembers = [
    {
      name: "Shah Khalid",
      role: "Head Chef",
      image: "/images/shah khalid.jpeg"
    },
    {
      name: "Chef Yuki Nakamura",
      role: "Sushi Master",
      image: "https://ui-avatars.com/api?name=Yuki+Nakamura&background=ef4444&color=fff&size=200"
    },
    {
      name: "Jamal",
      role: "Sous Chef",
      image: "/images/anas.jpeg"
    },
    {
      name: "Nasir",
      role: "Restaurant Manager",
      image: "/images/nasir.jpeg"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Team - Expert Chefs & Staff | Sushi Hanabi London</title>
        <meta name="description" content="Meet the expert team at Sushi Hanabi. Our skilled chefs and staff bring years of experience in Japanese cuisine to create exceptional dining experiences." />
        <meta name="keywords" content="sushi hanabi team, japanese chefs london, restaurant staff, sushi chefs" />
        <link rel="canonical" href="https://sushihanabi.uk/our-team" />
        <meta property="og:title" content="Our Team - Sushi Hanabi Restaurant" />
        <meta property="og:description" content="Meet the expert team at Sushi Hanabi, bringing years of experience in Japanese cuisine." />
        <meta property="og:url" content="https://sushihanabi.uk/our-team" />
      </Helmet>
      
      <TopBar />
      <Header />
      
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center bg-gray-900 dark:bg-black text-white pt-24 md:pt-32 pb-12 md:pb-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1920&q=80")`,
            opacity: 0.2
          }}
        />
        <div className="absolute inset-0 bg-black opacity-70"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-4 md:mb-6 uppercase tracking-wider">
            OUR TEAM
          </h1>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-8 md:mb-12 text-center px-4">
            Meet Our <span className="text-red-600 dark:text-red-400">Expert Team</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center px-2 sm:px-0">
                <div className="mb-3 sm:mb-4 relative">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full mx-auto overflow-hidden border-2 sm:border-3 md:border-4 border-red-600 dark:border-red-400 shadow-lg">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role} at Sushi Hanabi Restaurant London`}
                      title={`${member.name} - ${member.role}`}
                      className={`w-full h-full object-cover ${member.name === 'Nasir' ? 'object-top scale-110' : 'object-center'}`}
                      style={{
                        imageRendering: 'auto',
                        WebkitImageRendering: 'auto',
                        transform: member.name === 'Nasir' ? 'scale(1.1)' : 'scale(1)',
                        transformOrigin: 'center top'
                      }}
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api?name=${encodeURIComponent(member.name)}&background=ef4444&color=fff&size=200`;
                      }}
                    />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 dark:text-white mb-1 sm:mb-2">{member.name}</h3>
                <p className="text-xs sm:text-sm md:text-base text-red-600 dark:text-red-400 font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default OurTeam;

