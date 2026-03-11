function Founder() {
  return (
    <section className="py-24 bg-cream">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Founder Image */}
        <img
        //   src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
          alt="Keshav Arora"
          className="rounded-xl shadow-lg w-full h-[420px] object-cover"
        />

        {/* Founder Content */}
        <div>

          <h2 className="text-4xl font-semibold mb-4">
            Meet the Founder
          </h2>

          <h3 className="text-xl text-gold mb-4">
            Keshav Arora
          </h3>

          <p className="text-gray-600 leading-relaxed">
            Keshav Arora is a hospitality consultant dedicated to helping
            restaurants, cafés, and cloud kitchens launch profitable and
            scalable food businesses. Through structured planning,
            operational systems, and brand positioning strategies,
            he transforms food concepts into sustainable hospitality ventures.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Founder;