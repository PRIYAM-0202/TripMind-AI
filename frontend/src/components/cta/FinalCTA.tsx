import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";


const FinalCTA = () => {
  return (
    <section className="relative py-32">


      {/* Glow */}

      <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />


      <div className="mx-auto max-w-5xl px-6 lg:px-8">


        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:0.6
          }}

          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl md:p-16"

        >



          {/* Icon */}

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/20">

            <Sparkles className="h-7 w-7 text-violet-400"/>

          </div>




          <h2 className="mt-8 text-4xl font-bold text-white md:text-5xl">


            Stop Fighting Over

            <br/>


            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">

              Trip Expenses

            </span>


          </h2>





          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">


            Let TripMind AI track expenses, scan receipts,
            and create fair settlements automatically.

            Enjoy your trip. We'll handle the math.


          </p>





          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">


            <Button

              size="lg"

              className="bg-violet-600 hover:bg-violet-500"

            >

              Start Your Trip

              <ArrowRight className="ml-2 h-5 w-5"/>

            </Button>




            <Button

              size="lg"

              variant="outline"

            >

              Explore Demo

            </Button>



          </div>




        </motion.div>


      </div>


    </section>
  );
};


export default FinalCTA;