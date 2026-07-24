import { Sparkles } from "lucide-react";


const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 py-12">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">


        <div className="grid gap-10 md:grid-cols-4">


          {/* Brand */}

          <div className="md:col-span-2">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">

                <Sparkles className="h-5 w-5 text-white"/>

              </div>


              <h3 className="text-xl font-bold text-white">
                TripMind AI
              </h3>

            </div>


            <p className="mt-5 max-w-sm text-gray-400">

              AI-powered expense management that helps
              friends split trips fairly and effortlessly.

            </p>


          </div>




          {/* Product */}

          <div>

            <h4 className="font-semibold text-white">
              Product
            </h4>


            <ul className="mt-5 space-y-3 text-sm text-gray-400">

              <li className="hover:text-white cursor-pointer">
                Features
              </li>

              <li className="hover:text-white cursor-pointer">
                How It Works
              </li>

              <li className="hover:text-white cursor-pointer">
                Dashboard
              </li>

              <li className="hover:text-white cursor-pointer">
                Demo
              </li>

            </ul>


          </div>





          {/* Company */}

          <div>

            <h4 className="font-semibold text-white">
              Company
            </h4>


            <ul className="mt-5 space-y-3 text-sm text-gray-400">

              <li className="hover:text-white cursor-pointer">
                About
              </li>

              <li className="hover:text-white cursor-pointer">
                Contact
              </li>

              <li className="hover:text-white cursor-pointer">
                Privacy
              </li>

              <li className="hover:text-white cursor-pointer">
                Terms
              </li>

            </ul>


          </div>



        </div>





        {/* Bottom */}

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-gray-500">


          © {new Date().getFullYear()} TripMind AI.
          All rights reserved.


        </div>



      </div>


    </footer>
  );
};


export default Footer;