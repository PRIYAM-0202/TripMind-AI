import { motion } from "framer-motion";
import StatCard from "./StatCard";
import BudgetChart from "./BudgetChart";
import ExpenseList from "./ExpenseList";
import AIInsight from "./AIInsight";
import { stats } from "./dashboardData";


const DashboardPreview = () => {
  return (
    <section className="relative py-32">


      {/* Glow */}

      <div className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[140px]" />


      <div className="mx-auto max-w-7xl px-6 lg:px-8">



        {/* Heading */}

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

          className="mx-auto mb-16 max-w-3xl text-center"

        >


          <h2 className="text-4xl font-bold text-white md:text-5xl">

            Your Entire Trip

            <br/>

            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">

              Powered By AI

            </span>


          </h2>



          <p className="mt-6 text-lg text-gray-400">

            Track every payment, analyze spending patterns,
            scan receipts and get automatic settlements
            without manual calculations.

          </p>


        </motion.div>





        {/* Dashboard Container */}

        <motion.div

          initial={{
            opacity:0,
            scale:0.95
          }}

          whileInView={{
            opacity:1,
            scale:1
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:0.7
          }}

          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl"


        >


          {/* Top Stats */}

          <div className="grid gap-6 md:grid-cols-3">

            {stats.map((stat)=>(
              <StatCard
                key={stat.title}
                {...stat}
              />
            ))}

          </div>





          {/* Analytics */}

          <div className="mt-8 grid gap-6 lg:grid-cols-2">

            <BudgetChart />

            <AIInsight />

          </div>





          {/* Expenses */}

          <div className="mt-8">

            <ExpenseList />

          </div>


        </motion.div>


      </div>

    </section>
  );
};


export default DashboardPreview;