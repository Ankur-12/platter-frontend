function FrameworkSection() {
  return (
    <section id="framework" className="py-24 bg-primaryDark text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <h2 className="text-4xl md:text-5xl font-serif">
          ThePlatter.in <span className="text-gold">Framework</span>
        </h2>

        <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
          A structured execution model designed to transform hospitality ideas
          into profitable, scalable ventures.
        </p>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10 text-left">

          <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition">
            <h3 className="text-xl font-serif text-gold">01. Strategic Blueprint</h3>
            <p className="mt-4 text-gray-300">
              Market research, feasibility studies, financial modeling,
              and ROI forecasting before you invest.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition">
            <h3 className="text-xl font-serif text-gold">02. Operational Architecture</h3>
            <p className="mt-4 text-gray-300">
              Kitchen workflow optimization, layout engineering,
              and structured SOP development.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition">
            <h3 className="text-xl font-serif text-gold">03. Revenue Engineering</h3>
            <p className="mt-4 text-gray-300">
              Menu psychology, cost structuring, and pricing strategies
              designed for maximum margin.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-2xl hover:bg-white/10 transition">
            <h3 className="text-xl font-serif text-gold">04. Market Launch</h3>
            <p className="mt-4 text-gray-300">
              Branding, digital marketing, influencer strategy,
              and structured grand opening execution.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default FrameworkSection;
