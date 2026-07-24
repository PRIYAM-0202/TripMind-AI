import { motion } from "framer-motion";
import { BrainCircuit } from "lucide-react";


const spending = [
  {
    name: "Hotel",
    amount: "₹12,000",
    percent: 49,
  },
  {
    name: "Food",
    amount: "₹4,600",
    percent: 19,
  },
  {
    name: "Transport",
    amount: "₹3,500",
    percent: 14,
  },
  {
    name: "Activities",
    amount: "₹4,460",
    percent: 18,
  },
];


const BudgetChart = () => {
  return (
    <motion.div

      whileHover={{
        y:-5
      }}

      className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"

    >


      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-xl font-semibold text-white">

            Trip Spending Analysis

          </h3>


          <p className="mt-2 text-sm text-gray-400">

            AI categorized your expenses automatically.

          </p>

        </div>



        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20">

          <BrainCircuit className="h-5 w-5 text-violet-400"/>

        </div>


      </div>





      {/* Bars */}

      <div className="mt-8 space-y-5">


        {spending.map((item)=>(

          <div key={item.name}>


            <div className="mb-2 flex justify-between text-sm">

              <span className="text-gray-300">

                {item.name}

              </span>


              <span className="text-white">

                {item.amount}

              </span>


            </div>




            <div className="h-3 overflow-hidden rounded-full bg-white/10">


              <motion.div

                initial={{
                  width:0
                }}

                whileInView={{
                  width:`${item.percent}%`
                }}

                viewport={{
                  once:true
                }}

                transition={{
                  duration:1
                }}

                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-600"

              />


            </div>


          </div>


        ))}


      </div>





      {/* AI Message */}

      <div className="mt-8 rounded-2xl border border-violet-500/20 bg-violet-500/10 p-4">


        <p className="text-sm text-gray-300">

          ✨ AI Insight:
          <span className="text-white">
            {" "}Accommodation was your biggest expense.
            Consider booking earlier for future trips.
          </span>

        </p>


      </div>


    </motion.div>
  );
};


export default BudgetChart;