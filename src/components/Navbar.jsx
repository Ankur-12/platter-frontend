import logoBlack from "../assets/logo/logo-black.png";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <img
          src={logoBlack}
          alt="ThePlatter.in"
          className="h-12"
        />

        {/* Navigation */}
        <div className="hidden md:flex gap-8 text-gray-700 font-medium">

          <a href="#framework">Framework</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>

        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="bg-gold px-6 py-2 rounded-full text-sm"
        >
          Get Consultation
        </a>

      </div>

    </nav>
  );
}

export default Navbar;