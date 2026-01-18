import { Helmet } from "react-helmet-async";
import { useState } from 'react';
import { toast } from 'react-toastify';
import Header from "../Components/Restaurant/Header";
import TopBar from "../Components/Restaurant/TopBar";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [showEmail, setShowEmail] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`Contact Form Submission from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message:\n${formData.message}`
    );
    const mailtoLink = `mailto:sushihanabiltd@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show email address
    setShowEmail(true);
    toast.success(`Email client opened! Send to: sushihanabiltd@gmail.com`);
    
    // Reset form after a delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
      setShowEmail(false);
    }, 3000);
  };

  const handleWhatsApp = () => {
    const phoneNumber = '447415411233';
    const message = encodeURIComponent('Hello! I would like to contact you. Please help me.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Sushi Hanabi | Phone, Email, Address | London</title>
        <meta name="description" content="Contact Sushi Hanabi restaurant in London. Phone: 07757122223, Email: sushihanabiltd@gmail.com. Visit us at 53 Skyline Village, Lime Harbour, E14 9TS. Reservations, catering, and inquiries welcome." />
        <meta name="keywords" content="sushi hanabi contact, restaurant contact london, sushi restaurant phone number, japanese restaurant london contact" />
        <link rel="canonical" href="https://sushihanabi.uk/contact" />
        <meta property="og:title" content="Contact Us - Sushi Hanabi Restaurant | London" />
        <meta property="og:description" content="Contact Sushi Hanabi for reservations, catering, or any inquiries. Phone: 07757122223. Visit us at 53 Skyline Village, Lime Harbour, E14 9TS." />
        <meta property="og:url" content="https://sushihanabi.uk/contact" />
        <meta property="og:type" content="website" />
      </Helmet>

      <TopBar />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[40vh] sm:min-h-[50vh] md:min-h-[60vh] flex items-center justify-center bg-gradient-to-r from-red-600 to-red-800 dark:from-gray-900 dark:to-black pt-24 md:pt-32 pb-12 md:pb-20">
        <div className="absolute inset-0 bg-black bg-opacity-50 dark:bg-opacity-70"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-3 sm:mb-4 md:mb-6">
            Contact <span className="text-yellow-400">Us</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 px-2">
            We'd love to hear from you
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
              Get In <span className="text-red-600 dark:text-red-400">Touch</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg max-w-2xl mx-auto px-4">
              Get in touch with us for reservations, catering, or any inquiries
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
            {/* Contact Information */}
            <div className="order-2 lg:order-1">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-4 sm:p-6 md:p-8 mb-6">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-4 md:mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-red-100 dark:bg-red-900 p-3 rounded-full mr-4">
                      <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-white mb-1">Phone</h4>
                      <a href="tel:07757122223" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition">
                        07757122223
                      </a>
                      <br />
                      <a href="tel:07933666630" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition">
                        07933666630
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-red-100 dark:bg-red-900 p-3 rounded-full mr-4">
                      <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-white mb-1">Email</h4>
                      <a href="mailto:sushihanabiltd@gmail.com" className="text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition">
                        sushihanabiltd@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-red-100 dark:bg-red-900 p-3 rounded-full mr-4">
                      <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-white mb-1">Address</h4>
                      <p className="text-gray-600 dark:text-gray-300">53 skyline village, Lime Harbour, E14 9TS</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="mb-6">
                <button
                  onClick={handleWhatsApp}
                  className="w-full bg-green-600 dark:bg-green-500 text-white px-6 py-4 rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition font-semibold text-lg flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Message us on WhatsApp
                </button>
              </div>

              {/* Social Media */}
              <div className="flex space-x-4 justify-center md:justify-start">
                <a href="https://www.facebook.com/share/1FkDqTkR2m/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="bg-red-600 dark:bg-red-500 text-white p-3 rounded-full hover:bg-red-700 dark:hover:bg-red-600 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-4 sm:p-6 md:p-8 order-1 lg:order-2">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 dark:text-white mb-4 md:mb-6">Send Us a Message</h3>
              
              {showEmail && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg">
                  <p className="text-green-800 dark:text-green-200 font-semibold mb-2">📧 Email Address:</p>
                  <a 
                    href="mailto:sushihanabiltd@gmail.com" 
                    className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 underline text-lg font-bold"
                  >
                    sushihanabiltd@gmail.com
                  </a>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 dark:focus:ring-red-400 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 dark:focus:ring-red-400 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 dark:focus:ring-red-400 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 dark:focus:ring-red-400 focus:border-transparent outline-none resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 dark:bg-red-500 text-white px-8 py-4 rounded-lg hover:bg-red-700 dark:hover:bg-red-600 transition font-semibold text-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;

