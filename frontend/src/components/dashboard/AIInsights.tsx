import { Bot, Sparkles } from "lucide-react";

const suggestions = [
  "💰 You can save ₹2,350 by booking flights on Tuesday.",
  "🏔 Himachal is trending within your budget this month.",
  "🍜 AI recommends adding a local food tour to your itinerary.",
];

const AIInsights = () => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-violet-600/20 p-3">
          <Bot className="text-violet-400" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white">
            AI Insights
          </h2>

          <p className="text-sm text-gray-400">
            Personalized travel recommendations
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {suggestions.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-2xl bg-black/20 p-4"
          >
            <Sparkles className="mt-1 text-cyan-400" size={18} />

            <p className="text-gray-300">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInsights;