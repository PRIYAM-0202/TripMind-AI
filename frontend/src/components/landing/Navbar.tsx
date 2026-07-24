import { motion } from "framer-motion";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import AuthButtons from "./AuthButtons";
import useScroll from "@/hooks/useScroll";
import { useState } from "react";
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";


const Navbar = () => {
  const isScrolled = useScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
  className="fixed top-0 left-0 z-50 w-full"
  initial={{ opacity: 0, y: -30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    ease: "easeOut",
  }}
>
      <nav
        className={`mx-auto mt-4 flex h-20 max-w-7xl items-center justify-between transition-all duration-300
        ${
          isScrolled
            ? "rounded-2xl border border-white/10 bg-white/10 px-6 shadow-xl backdrop-blur-xl lg:px-8"
            : "bg-transparent px-6 lg:px-8"
        }`}
      >
        <Logo />

        <NavLinks />

        <>
  <AuthButtons />

  <button
    onClick={() => setMobileOpen(true)}
    className="md:hidden rounded-lg p-2 text-gray-300 hover:bg-white/10 hover:text-white"
    aria-label="Open menu"
  >
    <Menu className="h-6 w-6" />
  </button>

  <MobileMenu
    isOpen={mobileOpen}
    onClose={() => setMobileOpen(false)}
  />
</>
      </nav>
   </motion.header>
  );
};

export default Navbar;