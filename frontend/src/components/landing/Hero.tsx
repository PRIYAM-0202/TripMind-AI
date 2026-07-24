import { motion } from "framer-motion";
import HeroBadge from "./HeroBadge";
import HeroVisual from "./HeroVisual";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">

      {/* Background Glow */}
      <div className="absolute left-20 top-40 h-72 w-72 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="absolute right-20 top-64 h-80 w-80 rounded-full bg-indigo-500/20 blur-[140px]" />
      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Grid Background */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />


      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">


          {/* LEFT */}
          <motion.div
            initial={{ opacity:0, y:40 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.8 }}
            className="text-center lg:text-left"
          >

            <HeroBadge />


            <h1 className="mt-8 text-5xl font-bold leading-tight text-white md:text-7xl">

              Your Trip.
              <br />

              Your Expenses.
              <br />

              <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                Settled By AI.
              </span>

            </h1>


            <p className="mt-6 max-w-xl text-lg text-gray-400">

              TripMind AI tracks every expense, reads receipts,
              understands who paid what, and automatically creates
              the fairest split between your friends.

            </p>


            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">

              <Button
                size="lg"
                className="bg-violet-600 hover:bg-violet-500"
              >

                Start Your Trip

                <ArrowRight className="ml-2 h-5 w-5" />

              </Button>


              <Button
                variant="outline"
                size="lg"
              >

                <Sparkles className="mr-2 h-5 w-5" />

                See AI Demo

              </Button>


            </div>


            {/* Small Stats */}
            <div className="mt-12 flex justify-center gap-8 text-sm text-gray-400 lg:justify-start">

              <div>
                <p className="text-2xl font-bold text-white">
                  10K+
                </p>
                Trips Managed
              </div>


              <div>
                <p className="text-2xl font-bold text-white">
                  ₹50L+
                </p>
                Expenses Split
              </div>


              <div>
                <p className="text-2xl font-bold text-white">
                  AI
                </p>
                Powered
              </div>

            </div>


          </motion.div>



          {/* RIGHT */}

          <motion.div
            initial={{ opacity:0, scale:0.8 }}
            animate={{ opacity:1, scale:1 }}
            transition={{
              duration:0.8,
              delay:0.2
            }}
          >

            <HeroVisual />

          </motion.div>


        </div>
      </div>


    </section>
  );
};


export default Hero;