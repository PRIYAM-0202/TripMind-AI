import { Sparkles, Plus, Wallet } from "lucide-react";

const WelcomeBanner = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 p-8">

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur">
            <Sparkles size={18} />
            <span className="text-sm font-medium">
              AI Travel Assistant Online
            </span>
          </div>

          <h1 className="text-4xl font-bold text-white">
            Welcome back, Priyam 👋
          </h1>

          <p className="mt-4 max-w-xl text-white/90">
            Plan smarter trips, split expenses instantly, and let AI
            generate your perfect itinerary.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <button className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:scale-105">
              <Plus size={18} />
              Create Trip
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20">
              <Wallet size={18} />
              Split Expenses
            </button>

          </div>

        </div>

        <div className="hidden lg:block text-[140px] opacity-20">
          ✈️
        </div>

      </div>

    </section>
  );
};

export default WelcomeBanner;