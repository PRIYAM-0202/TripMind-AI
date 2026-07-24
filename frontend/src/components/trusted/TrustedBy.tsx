import { motion } from "framer-motion";
import LogoMarquee from "./LogoMarquee";

const TrustedBy = () => {
  return (
    <section className="py-20 border-y border-white/10 bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
            Trusted by Travelers Worldwide
          </p>
        </motion.div>

        <LogoMarquee />
      </div>
    </section>
  );
};

export default TrustedBy;