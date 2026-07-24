import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import { features } from "./featuresData";


const Features = () => {
  return (
    <section
      id="features"
      className="relative py-32"
    >


      {/* Background Glow */}

      <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-violet-600/20 blur-[120px]" />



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

          className="mx-auto mb-20 max-w-3xl text-center"

        >


          <h2 className="text-4xl font-bold text-white md:text-5xl">


            Everything Your Trip Needs


            <br/>


            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">

              Powered By AI

            </span>


          </h2>




          <p className="mt-6 text-lg text-gray-400">


            From scanning receipts to calculating fair settlements,
            TripMind AI removes the stress of managing group expenses.


          </p>



        </motion.div>






        {/* Feature Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">


          {features.map((feature)=>(

            <FeatureCard

              key={feature.title}

              {...feature}

            />

          ))}


        </div>



      </div>


    </section>
  );
};


export default Features;