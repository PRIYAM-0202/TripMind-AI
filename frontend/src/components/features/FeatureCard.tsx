import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

const FeatureCard = ({
  title,
  description,
  icon: Icon,
}: FeatureCardProps) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 via-violet-600/0 to-indigo-500/0 transition-all duration-500 group-hover:from-violet-600/10 group-hover:to-indigo-500/10" />

      {/* Icon */}
      <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600">
        <Icon className="h-8 w-8 text-white" />
      </div>

      <h3 className="relative mb-3 text-2xl font-semibold text-white">
        {title}
      </h3>

      <p className="relative leading-7 text-gray-400">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;