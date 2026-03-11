function Hero() {
  return (
    <section className="bg-primaryDark pt-32 pb-20">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          <h1 className="text-4xl md:text-5xl text-white font-semibold leading-tight">
            We Engineer Hospitality Brands That
            <span className="text-gold"> Endure.</span>
          </h1>

          <p className="mt-6 text-gray-300 leading-relaxed">
            From feasibility studies to grand openings, ThePlatter.in
            transforms restaurant ideas into structured,
            scalable and profitable ventures.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-6">

            <a
              href="#contact"
              className="bg-gold px-6 py-3 rounded-full font-medium"
            >
              Book Consultation
            </a>

            <a
              href="#portfolio"
              className="border border-gold text-gold px-6 py-3 rounded-full"
            >
              View Case Studies
            </a>

          </div>

        </div>

        {/* Hero Image */}
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
          alt="Restaurant interior"
          className="rounded-xl shadow-lg"
        />

      </div>

    </section>
  );
}

export default Hero;