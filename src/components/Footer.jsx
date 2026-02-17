function Footer() {
  return (
    <footer className="bg-primaryDark text-white py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h3 className="text-2xl font-serif text-gold">Platter.in</h3>

        <p className="mt-4 text-gray-400 max-w-xl mx-auto leading-relaxed">
          Transforming visionary ideas into profitable hospitality ventures
          through structured systems and innovative execution.
        </p>

        {/* Social Section */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://www.instagram.com/theplatter.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center w-12 h-12 border border-gray-600 rounded-full hover:border-gold transition duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6 text-gray-400 group-hover:text-gold transition duration-300"
            >
              <path d="M7.75 2C4.575 2 2 4.575 2 7.75v8.5C2 19.425 4.575 22 7.75 22h8.5C19.425 22 22 19.425 22 16.25v-8.5C22 4.575 19.425 2 16.25 2h-8.5zm0 2h8.5C18.493 4 20 5.507 20 7.75v8.5c0 2.243-1.507 3.75-3.75 3.75h-8.5C5.507 20 4 18.493 4 16.25v-8.5C4 5.507 5.507 4 7.75 4zm8.75 1a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z"/>
            </svg>
          </a>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-sm text-gray-500">
          © 2026 Platter.in. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
