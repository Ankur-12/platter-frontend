import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-cream/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <div className="text-2xl font-serif text-primaryDark">
          Platter<span className="text-gold">.</span>
        </div>

        <div className="hidden md:flex space-x-8 font-medium">
          <a href="#framework" className="hover:text-gold transition">Framework</a>
          <a href="#portfolio" className="hover:text-gold transition">Portfolio</a>
          <a href="#contact" className="hover:text-gold transition">Contact</a>
        </div>

        <a
          href="#contact"
          className="hidden md:inline-block bg-gold text-white px-5 py-2 rounded-full hover:opacity-90 transition"
        >
          Get Consultation
        </a>

        <button
          className="md:hidden text-primaryDark"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-cream px-6 pb-4 space-y-4">
          <a href="#framework" className="block">Framework</a>
          <a href="#portfolio" className="block">Portfolio</a>
          <a href="#contact" className="block">Contact</a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
