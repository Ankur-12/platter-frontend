function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-primaryDark text-white pt-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h1 className="text-5xl md:text-6xl font-serif leading-tight">
            We Engineer Hospitality Brands That{" "}
            <span className="text-gold">Endure.</span>
          </h1>

          <p className="mt-6 text-lg text-gray-300 leading-relaxed">
            From feasibility studies to grand openings, Platter.in transforms
            ambitious restaurant ideas into structured, scalable, and profitable ventures.
          </p>

          <div className="mt-10 flex space-x-6">
            <a
              href="#contact"
              className="bg-gold text-primaryDark px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
            >
              Book Consultation
            </a>

            <a
              href="#portfolio"
              className="border border-gold px-8 py-4 rounded-full hover:bg-gold hover:text-primaryDark transition duration-300"
            >
              View Case Studies
            </a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
              alt="Luxury Restaurant Interior"
              className="h-96 w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
