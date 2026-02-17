function ContactForm() {
  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl font-serif text-center">
          Let’s Architect Your Venture
        </h2>

        <form className="mt-12 space-y-6">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
          />

          <textarea
            placeholder="Tell us about your concept..."
            rows="5"
            className="w-full p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
          />

          <button
            type="submit"
            className="w-full bg-primaryDark text-white py-5 rounded-lg shadow-lg hover:bg-gold hover:text-primaryDark transition duration-300"
          >
            Submit Inquiry
          </button>

        </form>

      </div>
    </section>
  );
}

export default ContactForm;
