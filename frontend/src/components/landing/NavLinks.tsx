import { NAV_LINKS } from "@/config/navigation";

const NavLinks = () => {
  return (
    <div className="hidden items-center gap-8 md:flex">
      {NAV_LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="group relative text-sm font-medium text-gray-300 transition-colors duration-300 hover:text-white"
        >
          {link.label}

          <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-violet-500 transition-all duration-300 group-hover:w-full" />
        </a>
      ))}
    </div>
  );
};

export default NavLinks;