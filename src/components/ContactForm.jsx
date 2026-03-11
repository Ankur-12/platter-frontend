function ContactForm() {
  return (
    <section id="contact" className="py-24 bg-cream">

      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-semibold mb-12">
          Let’s Architect Your Venture
        </h2>

        {/* Contact Form */}
        <form className="space-y-6">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-4 rounded-lg border"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 rounded-lg border"
          />

          <textarea
            placeholder="Tell us about your concept..."
            className="w-full p-4 rounded-lg border h-32"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-lg font-semibold"
          >
            Submit Inquiry
          </button>

        </form>

<div className="mt-10 text-gray-600 text-sm space-y-3">

<h3 className="font-semibold text-lg">
Office Contact
</h3>

<p>
📞 <a href="tel:+918988557555">
+91 8988557555
</a>
</p>

<p>
✉ <a href="mailto:keshavarora@theplatter.in">
keshavarora@theplatter.in
</a>
</p>

<p>
📍 1820, Sector 6<br/>
New Housing Board<br/>
Karnal, Haryana 132001
</p>

</div>
      </div>

    </section>
  );
}

export default ContactForm;