import {
  Plus,
  Wallet,
  Bot,
} from "lucide-react";

const actions = [
  {
    title: "Create Trip",
    icon: Plus,
  },
  {
    title: "Add Expense",
    icon: Wallet,
  },
  {
    title: "Ask TripBot",
    icon: Bot,
  },
];

const QuickActions = () => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Quick Actions
      </h2>

      <div className="space-y-4">

        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.title}
              className="flex w-full items-center gap-4 rounded-2xl bg-violet-600 px-5 py-4 text-white transition hover:bg-violet-500"
            >
              <Icon className="h-5 w-5" />

              {action.title}
            </button>
          );
        })}

      </div>

    </div>
  );
};

export default QuickActions;