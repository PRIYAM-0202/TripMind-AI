import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";


interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
}


const StatCard = ({
  title,
  value,
  icon: Icon,
}: StatCardProps) => {

  return (

    <motion.div

      initial={{
        opacity:0,
        y:30
      }}

      whileInView={{
        opacity:1,
        y:0
      }}

      viewport={{
        once:true
      }}

      whileHover={{
        y:-8,
        scale:1.02
      }}

      transition={{
        duration:0.4
      }}


      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"

    >


      {/* Hover Glow */}

      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/0 to-indigo-600/0 transition duration-500 group-hover:from-violet-600/10 group-hover:to-indigo-600/10"/>



      {/* AI Badge */}

      <div className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-violet-500/10 px-2 py-1 text-xs text-violet-400">

        <Sparkles className="h-3 w-3"/>

        AI

      </div>





      {/* Icon */}

      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 shadow-lg shadow-violet-600/20">


        <Icon className="h-7 w-7 text-white"/>


      </div>





      {/* Content */}

      <p className="mt-6 text-sm text-gray-400">

        {title}

      </p>



      <h3 className="mt-2 text-3xl font-bold text-white">

        {value}

      </h3>




    </motion.div>

  );

};


export default StatCard;