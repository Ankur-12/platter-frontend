import founderImgMain from "../assets/founder/Founder6.JPG";
// Import your two new images below! Change the numbers to match the files he wants.
import founderImg2 from "../assets/founder/Founder1.JPG"; 
import founderImg3 from "../assets/founder/Founder4.JPG";

function Founder() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">

        {/* Founder Images Collage */}
        <div className="flex flex-col gap-6 md:sticky md:top-28">
          
          {/* Main Top Image */}
          <img
            src={founderImgMain}
            alt="Keshav Arora - Founder"
            loading="lazy"
            className="rounded-2xl shadow-lg w-full h-[350px] md:h-[400px] object-cover"
          />
          
          {/* Bottom Two Images (Side by Side) */}
          <div className="grid grid-cols-2 gap-6">
            <img
              src={founderImg2}
              alt="Keshav Arora Culinary"
              loading="lazy"
              className="rounded-2xl shadow-lg w-full h-[200px] md:h-[240px] object-cover"
            />
            <img
              src={founderImg3}
              alt="Keshav Arora Platter"
              loading="lazy"
              className="rounded-2xl shadow-lg w-full h-[200px] md:h-[240px] object-cover"
            />
          </div>

        </div>

        {/* Founder Content */}
        <div>
          <h2 className="text-4xl font-semibold mb-4">
            Meet the Founder
          </h2>

          <h3 className="text-xl text-gold mb-6">
            Keshav Arora
          </h3>

          <div className="space-y-5 text-gray-600 leading-relaxed">
            <p>
              <strong>The Beginning: A Thought That Became The Platter</strong><br />
              The idea behind The Platter was born from a simple observation: many passionate entrepreneurs dream of opening restaurants, cafés or bakeries, but very few truly understand the complexity behind building and sustaining a successful hospitality business.
            </p>
            <p>
              During my years working in professional kitchens across Australia, I experienced the hospitality industry at a highly structured and refined level. From pastry kitchens to organized restaurant systems, I learned that successful businesses are not built by food alone — they are built through planning, systems, management and brand experience.
            </p>
            <p>
              When I returned to India, I noticed a large gap. Many restaurants opened with passion and investment but lacked the strategic foundation required to survive long term. That realisation became the foundation of The Platter — a complete end-to-end restaurant consultancy that transforms ideas into fully operational hospitality brands.
            </p>
            <p>
              <strong>My Journey in the Culinary World</strong><br />
              My professional journey in hospitality began more than eight years ago in Australia, where I trained and worked as a professional pastry chef in disciplined culinary environments. Working there shaped my understanding of food not only as a craft but as a structured business operation.
            </p>
            <p>
              This dual exposure of culinary craftsmanship and business strategy defines the approach I bring to hospitality today. The goal is simple: to help passionate entrepreneurs build restaurants that are beautiful, efficient, profitable and long lasting.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Founder;