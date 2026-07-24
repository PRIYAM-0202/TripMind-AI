import { Bell, Search } from "lucide-react";

const Topbar = () => {
  return (
    <header className="flex h-20 items-center justify-between border-b border-white/10 bg-[#09090f] px-8">

      <div>
  <h2 className="text-2xl font-semibold text-white">
    TripMind AI
  </h2>

  <p className="text-sm text-gray-400">
    Smart Travel Dashboard
  </p>
</div>

      <div className="flex items-center gap-4">

        <div className="flex items-center rounded-xl bg-white/5 px-4 py-2">

          <Search className="mr-2 h-5 w-5 text-gray-400" />

          <input
            placeholder="Search..."
            className="bg-transparent text-white outline-none"
          />

        </div>

        <button className="rounded-xl bg-white/5 p-3">

          <Bell className="h-5 w-5 text-white" />

        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-600 font-bold text-white">
          P
        </div>

      </div>

    </header>
  );
};

export default Topbar;