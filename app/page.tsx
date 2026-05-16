export default function PremiumPhotographyBrandWebsite() {
  const portfolio = [
    {
      category: 'Weddings',
      image:
        'https://res.cloudinary.com/dmisohiwd/image/upload/v1778423622/IMG_8918_yjgio6.jpg',
    },
    {
      category: 'Portraits',
      image:
        'https://res.cloudinary.com/dmisohiwd/image/upload/v1778423622/_MG_6942_pt8a3i.jpg',
    },
    {
      category: 'Fashion',
      image:
        'https://res.cloudinary.com/dmisohiwd/image/upload/v1778423624/ChatGPT_Image_May_4_2026_03_00_42_PM_1_xvl3fs.png',
    },
    {
      category: 'Lifestyle',
      image:
        'https://res.cloudinary.com/dmisohiwd/image/upload/v1778423624/ChatGPT_Image_May_4_2026_03_00_42_PM_1_xvl3fs.png',
    },
    {
      category: 'Events',
      image:
        'https://res.cloudinary.com/dmisohiwd/image/upload/v1778423621/enhanced_4k_instagram_abqjy4.jpg',
    },
    {
      category: 'Editorial',
      image:
        'https://res.cloudinary.com/dmisohiwd/image/upload/v1778423621/enhanced_4k_instagram_abqjy4.jpg',
    },
  ];

  const services = [
    {
      title: 'Wedding Photography',
      description:
        'Elegant storytelling coverage capturing every meaningful detail and emotion of your special day.',
    },
    {
      title: 'Portrait Sessions',
      description:
        'Luxury portraits crafted with cinematic lighting, natural posing, and timeless editing.',
    },
    {
      title: 'Brand & Fashion',
      description:
        'Creative visuals for brands, editorials, campaigns, and modern fashion storytelling.',
    },
  ];

  return (
    <div className="bg-[#0b0b0b] text-white min-h-screen overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl tracking-[0.35em] uppercase font-semibold">
              Black and Best Media
            </h1>
          </div>

          <div className="hidden md:flex gap-8 uppercase tracking-[0.2em] text-sm text-gray-300">
            <a href="#home" className="hover:text-white transition">
              Home
            </a>
            <a href="#portfolio" className="hover:text-white transition">
              Portfolio
            </a>
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#services" className="hover:text-white transition">
              Services
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-center"
      >
        <img
          src="https://res.cloudinary.com/dmisohiwd/image/upload/v1778423622/IMG_8918_yjgio6.jpg"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#0b0b0b]" />

        <div className="relative z-10 px-6 max-w-5xl">
          <p className="uppercase tracking-[0.45em] text-sm text-gray-300 mb-6">
            Luxury Photography Experience
          </p>

          <h2 className="text-5xl md:text-8xl font-light leading-tight mb-8">
            Beyond the lens
          </h2>

          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
            Wedding, portrait, editorial, and lifestyle photography crafted with emotion, elegance, and a refined artistic vision.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <a
              href="#portfolio"
              className="px-10 py-4 rounded-full bg-white text-black font-medium hover:scale-105 transition duration-300"
            >
              Explore Portfolio
            </a>

            <a
              href="#contact"
              className="px-10 py-4 rounded-full border border-white hover:bg-white hover:text-black transition duration-300"
            >
              Book a Session
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            ['250+', 'Projects Completed'],
            ['120+', 'Happy Clients'],
            ['2+', 'Years Experience'],
          ].map((item, index) => (
            <div key={index}>
              <h3 className="text-4xl md:text-5xl font-light mb-2">
                {item[0]}
              </h3>
              <p className="text-gray-400 uppercase tracking-[0.2em] text-xs">
                {item[1]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="uppercase tracking-[0.4em] text-sm text-gray-400 mb-4">
            Portfolio
          </p>
          <h3 className="text-5xl md:text-6xl font-light">
            Featured Work
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {portfolio.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[2rem]"
            >
              <img
                src={item.image}
                alt={item.category}
                className="w-full h-[500px] object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

              <div className="absolute bottom-8 left-8">
                <p className="uppercase tracking-[0.3em] text-xs text-gray-300 mb-2">
                  Photography
                </p>
                <h4 className="text-3xl font-light">{item.category}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 bg-white text-black px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://res.cloudinary.com/dmisohiwd/image/upload/v1778423622/IMG_8918_yjgio6.jpg"
              alt="Photographer"
              className="rounded-[2rem] w-full h-[700px] object-cover shadow-2xl"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.4em] text-sm text-gray-500 mb-5">
              About The Brand
            </p>

            <h3 className="text-5xl md:text-6xl font-light leading-tight mb-8">
              Elevating photography into timeless visual storytelling.
            </h3>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Black and Best Media is a premium photography brand focused on cinematic storytelling, authentic emotions, and refined aesthetics. Every session is designed to create elegant imagery that feels timeless and unforgettable.
            </p>

            <p className="text-gray-700 text-lg leading-relaxed mb-10">
              From intimate portraits to grand wedding celebrations and editorial campaigns, our approach combines creativity, precision, and artistic direction to deliver extraordinary visual experiences.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div>
                <h4 className="text-3xl font-light mb-2">Luxury</h4>
                <p className="text-gray-600">
                  Premium client experience from start to finish.
                </p>
              </div>

              <div>
                <h4 className="text-3xl font-light mb-2">Creative</h4>
                <p className="text-gray-600">
                  Cinematic visuals with artistic direction.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-block px-10 py-4 rounded-full bg-black text-white hover:scale-105 transition"
            >
              Start Your Project
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-28 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="uppercase tracking-[0.4em] text-sm text-gray-400 mb-4">
            Services
          </p>

          <h3 className="text-5xl md:text-6xl font-light">
            Premium Photography Services
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-10 hover:-translate-y-3 transition duration-500"
            >
              <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-8 text-2xl">
                0{index + 1}
              </div>

              <h4 className="text-3xl font-light mb-6">
                {service.title}
              </h4>

              <p className="text-gray-400 leading-relaxed text-lg mb-8">
                {service.description}
              </p>

              <button className="uppercase tracking-[0.2em] text-sm text-white border-b border-white pb-1">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-28 px-6 bg-[#111111]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[0.4em] text-sm text-gray-500 mb-4">
            Testimonials
          </p>

          <h3 className="text-5xl md:text-6xl font-light mb-16">
            Client Experiences
          </h3>

          <div className="bg-white/5 border border-white/10 rounded-[2rem] p-12 md:p-16">
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-gray-200 mb-10">
              “The entire experience felt luxurious and professional from beginning to end. The final photographs were breathtaking and captured every emotion beautifully.”
            </p>

            <div>
              <h4 className="text-xl uppercase tracking-[0.2em]">
                Sarah & Daniel
              </h4>
              <p className="text-gray-500 mt-2">Wedding Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 text-center">
        <p className="uppercase tracking-[0.4em] text-sm text-gray-500 mb-4">
          Ready To Work Together?
        </p>

        <h3 className="text-5xl md:text-7xl font-light leading-tight mb-8 max-w-5xl mx-auto">
          Let’s Create Something Timeless & Beautiful.
        </h3>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          Whether it’s your wedding, personal brand, fashion editorial, or special event, we create visuals that leave a lasting impression.
        </p>

        <a
          href="#contact"
          className="inline-block px-12 py-5 rounded-full bg-white text-black font-medium hover:scale-105 transition"
        >
          Book Your Session
        </a>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-28 px-6 bg-white text-black"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[0.4em] text-sm text-gray-500 mb-4">
              Contact
            </p>

            <h3 className="text-5xl md:text-6xl font-light leading-tight mb-8">
              Let’s Bring Your Vision To Life.
            </h3>

            <p className="text-gray-700 text-lg leading-relaxed mb-10">
              Reach out for bookings, collaborations, and creative projects. We’ll respond within 24 hours.
            </p>

            <div className="space-y-6 text-lg">
              <div>
                <p className="text-gray-500 uppercase tracking-[0.2em] text-sm mb-1">
                  Email
                </p>
                <p>muhammedabdulbaaki10@gmail.com</p>
              </div>

              <div>
                <p className="text-gray-500 uppercase tracking-[0.2em] text-sm mb-1">
                  Phone
                </p>
                <p>+233 59 622 1330</p>
              </div>

              <div>
                <p className="text-gray-500 uppercase tracking-[0.2em] text-sm mb-1">
                  Instagram
                </p>
                <p>@black.bestmedia</p>
              </div>
            </div>
          </div>

          <div className="bg-black text-white rounded-[2rem] p-10">
            <div className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 outline-none"
              />

              <textarea
                rows="6"
                placeholder="Tell us about your project"
                className="w-full p-4 rounded-xl bg-white/10 border border-white/10 outline-none"
              />

              <button className="w-full py-4 rounded-full bg-white text-black font-medium hover:scale-[1.02] transition">
                Send Inquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-gray-500 text-sm bg-black">
        <p>
          © 2026 Baaki Studios. Crafted for timeless storytelling.
        </p>
      </footer>
    </div>
  );
}

