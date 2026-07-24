import { motion } from "framer-motion";

const steps = [
  "Understanding your prompt...",
  "Finding the best destination...",
  "Estimating your budget...",
  "Planning itinerary...",
  "Preparing recommendations...",
];

const LoadingState = () => {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

      <h2 className="mb-8 text-center text-3xl font-bold text-white">
        🤖 TripMind AI is thinking...
      </h2>

      <div className="space-y-6">
        {steps.map((step, index) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.4 }}
          >
            <p className="mb-2 text-gray-300">{step}</p>

            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-violet-500"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 1,
                  delay: index * 0.4,
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default LoadingState;