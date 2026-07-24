import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/config/navigation";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 z-50 h-full w-80 border-l border-white/10 bg-[#09090F] p-6 md:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 25,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                TripMind AI
              </h2>

              <button
                onClick={onClose}
                className="rounded-lg p-2 text-gray-300 hover:bg-white/10 hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>


            {/* Links */}
            <div className="mt-10 flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={onClose}
                  className="text-lg text-gray-300 transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>


            {/* Auth */}
            <div className="mt-10 flex flex-col gap-4">
              <Button
                variant="ghost"
                className="justify-start text-gray-300 hover:bg-white/10 hover:text-white"
              >
                Login
              </Button>

              <Button className="bg-violet-600 hover:bg-violet-500">
                Sign Up
              </Button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;