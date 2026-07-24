import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { aiInsight } from "./dashboardData";


const AIInsight = () => {
  return (
    <motion.div
      whileHover={{
        y:-5
      }}
      className="rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/10 to-indigo-600/10 p-6 backdrop-blur-xl"
    >


      {/* Header */}

      <div className="mb-5 flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20">

          <Sparkles className="h-5 w-5 text-violet-400" />

        </div>


        <h3 className="text-xl font-semibold text-white">

          {aiInsight.title}

        </h3>


      </div>





      {/* AI Message */}

      <p className="leading-7 text-gray-300">

        {aiInsight.message}

      </p>





      {/* Settlement Preview */}

      <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-black/20 p-4">


        <div className="flex items-center justify-between text-sm text-gray-300">

          <span>
            Rahul → Priyam
          </span>

          <span className="font-semibold text-white">
            ₹840
          </span>

        </div>



        <div className="flex items-center justify-between text-sm text-gray-300">

          <span>
            Aman → Priyam
          </span>

          <span className="font-semibold text-white">
            ₹560
          </span>

        </div>



        <div className="flex items-center justify-between text-sm text-gray-300">

          <span>
            Neha → Priyam
          </span>

          <span className="font-semibold text-white">
            ₹280
          </span>

        </div>


      </div>





      {/* Status */}

      <div className="mt-5 flex items-center justify-between rounded-xl bg-green-500/10 px-4 py-3">


        <div className="flex items-center gap-2 text-sm text-green-400">

          <CheckCircle2 className="h-5 w-5"/>

          Trip Balanced

        </div>



        <ArrowRight className="h-4 w-4 text-green-400"/>


      </div>



    </motion.div>
  );
};


export default AIInsight;