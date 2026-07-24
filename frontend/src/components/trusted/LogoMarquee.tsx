import { motion } from "framer-motion";

const logos = [
  "GOOGLE",
  "AIRBNB",
  "BOOKING",
  "UBER",
  "EXPEDIA",
  "TRIPADVISOR",
];

const LogoMarquee = () => {
  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...logos, ...logos].map((logo, index) => (
          <div
            key={index}
            className="text-lg font-semibold tracking-widest text-gray-500"
          >
            {logo}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default LogoMarquee;