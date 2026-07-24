const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-10">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center text-gray-400 md:flex-row">

        <div>

          <h3 className="text-xl font-bold text-white">
            TripMind AI
          </h3>

          <p className="mt-2 text-sm">
            AI-powered travel planning and smart expense management.
          </p>

        </div>

        <div className="flex gap-8 text-sm">

          <a href="#">
            Features
          </a>

          <a href="#">
            Dashboard
          </a>

          <a href="#">
            Contact
          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;