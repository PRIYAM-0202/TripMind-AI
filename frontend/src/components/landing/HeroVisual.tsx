import { Bot, Receipt, Users, Wallet, Sparkles } from "lucide-react";
import { motion } from "framer-motion";


const HeroVisual = () => {
  return (
    <motion.div
      className="relative mx-auto mt-16 max-w-md"
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >

      {/* Glow */}
      <div className="absolute inset-0 rounded-3xl bg-violet-600/20 blur-3xl" />


      {/* Main Card */}
      <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">


        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
            <Bot className="h-5 w-5 text-white"/>
          </div>


          <div>

            <p className="font-semibold text-white">
              TripMind AI
            </p>

            <p className="text-sm text-gray-400">
              Expense intelligence active
            </p>

          </div>

        </div>



        {/* Trip Card */}

        <div className="mt-6 rounded-2xl bg-white/10 p-4">

          <div className="flex justify-between">

            <div>
              <p className="text-sm text-gray-400">
                Current Trip
              </p>

              <p className="text-lg font-semibold text-white">
                Rishikesh Adventure 🏔️
              </p>
            </div>


            <Sparkles className="h-6 w-6 text-violet-400"/>

          </div>



          <div className="mt-4 flex justify-between">

            <div>

              <p className="text-sm text-gray-400">
                Total Expense
              </p>

              <p className="text-2xl font-bold text-white">
                ₹24,560
              </p>

            </div>


            <div>

              <p className="text-sm text-gray-400">
                Members
              </p>

              <p className="text-2xl font-bold text-white">
                7
              </p>

            </div>


          </div>

        </div>




        {/* AI Settlement */}

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">


          <div className="flex items-center gap-2">

            <Wallet className="h-5 w-5 text-violet-400"/>

            <p className="font-semibold text-white">
              AI Settlement
            </p>

          </div>



          <div className="mt-4 space-y-3 text-sm">


            <div className="flex justify-between text-gray-300">

              <span>
                Rahul → Priyam
              </span>

              <span className="text-white">
                ₹840
              </span>

            </div>



            <div className="flex justify-between text-gray-300">

              <span>
                Aman → Priyam
              </span>

              <span className="text-white">
                ₹560
              </span>

            </div>


          </div>


        </div>





        {/* AI Receipt Scan */}

        <div className="mt-5 grid grid-cols-2 gap-4">


          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">

            <Receipt className="mb-2 h-5 w-5 text-violet-400"/>

            <p className="text-sm text-gray-400">
              Receipt AI
            </p>

            <p className="font-semibold text-white">
              Detected ✓
            </p>


          </div>




          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">


            <Users className="mb-2 h-5 w-5 text-violet-400"/>

            <p className="text-sm text-gray-400">
              Fair Split
            </p>

            <p className="font-semibold text-white">
              Calculated ✓
            </p>


          </div>


        </div>



      </div>


    </motion.div>
  );
};


export default HeroVisual;