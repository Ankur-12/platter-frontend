function CaseStudies() {
  return (
    <section id="portfolio" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-serif">
          Built for <span className="text-gold">Performance</span>.
        </h2>

        <p className="mt-6 text-gray-700 max-w-2xl mx-auto leading-relaxed">
          We don’t just design spaces — we engineer profitable hospitality systems.
        </p>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-10 text-left">

          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300">
            <h3 className="text-xl font-serif text-primaryDark">
              The Golden Oak
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Fine-dining concept engineered for operational efficiency.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>14% reduction in food cost</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>22% workflow efficiency improvement</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>Break-even in 8 months</span>
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300">
            <h3 className="text-xl font-serif text-primaryDark">
              Urban Brew Café
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Boutique café brand structured for multi-location scalability.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>18% increase in average ticket size</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>SOP system for 3-location expansion</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>Optimized menu pricing strategy</span>
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transform transition duration-300">
            <h3 className="text-xl font-serif text-primaryDark">
              Cloud Kitchen X
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Delivery-first kitchen built for high-margin efficiency.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>30% reduction in prep time</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>Optimized aggregator visibility</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold mr-3">✔</span>
                <span>Compact high-output kitchen model</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}

export default CaseStudies;
