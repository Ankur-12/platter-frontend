import logoWhite from "../assets/logo/logo-white.png";

function Footer() {
  return (
    <footer className="bg-primaryDark text-center py-16 px-6">

      <img
        src={logoWhite}
        alt="ThePlatter.in"
        className="h-14 mx-auto mb-6"
      />

      <p className="text-gold text-sm mb-4">
        Everything on one plate
      </p>

      <p className="text-gray-400 max-w-lg mx-auto text-sm">
        Transforming visionary ideas into profitable hospitality ventures
        through structured planning and consultancy.
      </p>

      <div className="mt-8 text-gray-400 space-y-2 text-sm">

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

      </div>

      <div className="mt-10 border-t border-gray-700 pt-6">
        <p className="text-gray-500 text-sm">
          © 2026 ThePlatter.in
        </p>
      </div>

    </footer>
  );
}

export default Footer;