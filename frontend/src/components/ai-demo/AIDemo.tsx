import { motion } from "framer-motion";
import ChatBubble from "./ChatBubble";
import { prompts } from "./prompts";

const AIDemo = () => {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <h2 className="text-5xl font-bold text-white">
            Talk To
            <br />

            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
              TripMind AI
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-400">
            Just type your travel requirements and let AI do everything.
          </p>
        </motion.div>

        <div className="mx-auto max-w-3xl space-y-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

          {prompts.map((prompt, index) => (
            <div key={index} className="space-y-4">

              <ChatBubble text={prompt.user} />

              {prompt.ai.map((item) => (
                <ChatBubble
                  key={item}
                  text={item}
                  ai
                />
              ))}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default AIDemo;