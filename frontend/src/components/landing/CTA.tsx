import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="relative py-32">

      <div className="mx-auto max-w-6xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-700/20 via-indigo-700/20 to-cyan-700/20 p-14 text-center backdrop-blur-xl"
        >

          <h2 className="text-5xl font-bold text-white">
            Ready for Your
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}Next Adventure?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            Plan smarter, manage expenses effortlessly, and travel together
            with AI-powered assistance.
          </p>

          <Button
            size="lg"
            className="mt-10 bg-violet-600 hover:bg-violet-500"
          >
            Start Planning

            <ArrowRight className="ml-2 h-5 w-5" />

          </Button>

        </motion.div>

      </div>

    </section>
  );
};

export default CTA;