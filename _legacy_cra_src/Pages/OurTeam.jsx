import { Helmet } from "react-helmet-async";
import PageHero from "../Components/Restaurant/PageHero";

function OurTeam() {
  const teamMembers = [
    {
      name: "Shah Khalid",
      role: "Head Chef",
      image: "/images/shah khalid.jpeg",
    },
    {
      name: "Jamal",
      role: "Sous Chef",
      image: "/images/anas.jpeg",
    },
    {
      name: "Nasir",
      role: "Restaurant Manager",
      image: "/images/nasir.jpeg",
    },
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

      <PageHero title="Our Team" crumb="Team" />

      <section className="section-paper py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-10 md:mb-14 text-center">
            Meet Our <span className="text-brand-crimson">Expert Team</span>
          </h2>

          <div className="scene-3d grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member) => (
              <div key={member.name} className="dish-card text-center p-6">
                <div className="avatar-3d w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full mx-auto overflow-hidden border-4 border-brand-crimson mb-4">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role} at Sushi Hanabi Restaurant London`}
                    title={`${member.name} - ${member.role}`}
                    className={`w-full h-full object-cover ${member.name === "Nasir" ? "object-top scale-110" : "object-center"}`}
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api?name=${encodeURIComponent(member.name)}&background=c1121f&color=fff&size=200`;
                    }}
                  />
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-800 dark:text-white mb-1">{member.name}</h3>
                <p className="text-sm md:text-base text-brand-crimson font-semibold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default OurTeam;
