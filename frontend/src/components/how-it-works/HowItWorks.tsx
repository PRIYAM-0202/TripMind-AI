import { motion } from "framer-motion";
import {
  Search,
  Brain,
  Wallet,
  Plane,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Describe Your Trip",
    description:
      "Tell TripMind where you're going, your budget, number of travelers and travel style.",
  },
  {
    icon: Brain,
    title: "AI Plans Everything",
    description:
      "TripMind creates your itinerary, suggests hotels, transport and activities automatically.",
  },
  {
    icon: Wallet,
    title: "Track Expenses",
    description:
      "Add expenses manually or upload bills. AI categorizes and splits them fairly.",
  },
  {
    icon: Plane,
    title: "Enjoy Your Journey",
    description:
      "Travel stress-free while TripMind keeps budgets, payments and reminders organized.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <h2 className="text-5xl font-bold text-white">
            How
            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
              {" "}TripMind AI{" "}
            </span>
            Works
          </h2>

          <p className="mt-6 text-lg text-gray-400">
            From planning to splitting expenses — everything happens in four simple steps.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -8,
                }}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600">
                  <Icon className="h-8 w-8 text-white" />
                </div>

                <div className="mb-3 text-sm font-semibold text-violet-400">
                  Step {index + 1}
                </div>

                <h3 className="mb-4 text-2xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;