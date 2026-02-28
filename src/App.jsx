import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import ProblemSection from "./components/ProblemSection";
import FrameworkSection from "./components/FrameworkSection";
import CaseStudies from "./components/CaseStudies";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import VisualShowcase from "./components/VisualShowcase";
function App() {
  return (
    <div className="scroll-smooth">
      <Navbar />
      <Hero />
      <TrustBar />
      <ProblemSection />
      <FrameworkSection />
      <VisualShowcase />
      <CaseStudies />
      <WhyChooseUs />
      <Testimonials />
      <FinalCTA />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
