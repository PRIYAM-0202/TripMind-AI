import {
  LayoutDashboard,
  Map,
  Wallet,
  Bot,
  Settings,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Trips",
    icon: Map,
  },
  {
    title: "Expenses",
    icon: Wallet,
  },
  {
    title: "TripBot",
    icon: Bot,
  },
  {
    title: "Settings",
    icon: Settings,
  },
];

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-72 flex-col border-r border-white/10 bg-[#0d0d16]">

      <div className="border-b border-white/10 p-8">

        <h1 className="text-2xl font-bold text-white">
          TripMind AI
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Smart Travel Planner
        </p>

      </div>

      <nav className="flex-1 p-4">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="mb-2 flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-gray-300 transition hover:bg-violet-600 hover:text-white"
            >
              <Icon className="h-5 w-5" />

              {item.title}
            </button>
          );
        })}

      </nav>

    </aside>
  );
};

export default Sidebar;