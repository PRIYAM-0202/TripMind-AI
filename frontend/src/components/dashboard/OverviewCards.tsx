import {
  Wallet,
  Map,
  Users,
  IndianRupee,
} from "lucide-react";

const cards = [
  {
    title: "Active Trips",
    value: "3",
    icon: Map,
    color: "text-violet-400",
  },
  {
    title: "Total Budget",
    value: "₹42,000",
    icon: IndianRupee,
    color: "text-cyan-400",
  },
  {
    title: "Expenses",
    value: "₹18,600",
    icon: Wallet,
    color: "text-green-400",
  },
  {
    title: "Members",
    value: "12",
    icon: Users,
    color: "text-orange-400",
  },
];

const OverviewCards = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-gray-400">
                  {card.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                  {card.value}
                </h2>
              </div>

              <div className="rounded-2xl bg-white/5 p-4">
                <Icon className={`h-7 w-7 ${card.color}`} />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OverviewCards;