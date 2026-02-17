function ProblemSection() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-6 text-center">
        
        <h2 className="text-4xl md:text-5xl font-serif leading-tight">
          The Hospitality Industry Rewards{" "}
          <span className="text-gold">Precision</span>.
        </h2>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          Most restaurants fail not because of poor food —
          but because of poor systems.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-10 text-left">
          
          <ul className="space-y-5">
            <li className="flex items-start">
              <span className="text-gold mr-3">✔</span>
              <span>Uncontrolled food costs</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold mr-3">✔</span>
              <span>Inefficient kitchen workflow</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold mr-3">✔</span>
              <span>Weak brand positioning</span>
            </li>
          </ul>

          <ul className="space-y-5">
            <li className="flex items-start">
              <span className="text-gold mr-3">✔</span>
              <span>Poor financial forecasting</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold mr-3">✔</span>
              <span>Lack of structured launch strategy</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold mr-3">✔</span>
              <span>Marketing without direction</span>
            </li>
          </ul>

        </div>

        <p className="mt-12 text-xl font-medium">
          We eliminate these risks before your first guest walks in.
        </p>

      </div>
    </section>
  );
}

export default ProblemSection;
