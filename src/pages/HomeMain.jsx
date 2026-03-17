import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustBar from "../components/TrustBar";
import ProblemSection from "../components/ProblemSection";
import FrameworkSection from "../components/FrameworkSection";
import VisualShowcase from "../components/VisualShowcase";
import CaseStudies from "../components/CaseStudies";
import Founder from "../components/Founder";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import FinalCTA from "../components/FinalCTA";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import WhatsappButton from "../components/WhatsappButton";

function HomeMain() {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />
        <TrustBar />
        <ProblemSection />
        <FrameworkSection />
        <VisualShowcase />
        <CaseStudies />
        <Founder />
        <WhyChooseUs />
        <Testimonials />
        <FinalCTA />
        <ContactForm />
      </main>

      <Footer />
      <WhatsappButton />
    </div>
  );
}

export default HomeMain;