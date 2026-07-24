import { motion } from "framer-motion";

interface ChatBubbleProps {
  text: string;
  ai?: boolean;
}

const ChatBubble = ({ text, ai = false }: ChatBubbleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: ai ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`max-w-md rounded-2xl p-4 text-sm ${
        ai
          ? "bg-violet-600 text-white ml-auto"
          : "bg-white/10 text-gray-300"
      }`}
    >
      {text}
    </motion.div>
  );
};

export default ChatBubble;