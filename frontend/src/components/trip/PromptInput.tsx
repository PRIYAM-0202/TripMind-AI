import { Sparkles } from "lucide-react";

interface PromptInputProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
}

const suggestions = [
  "Goa with friends",
  "Manali in December",
  "Rishikesh adventure",
  "Weekend in Jaipur",
];

const PromptInput = ({
  prompt,
  onPromptChange,
  onGenerate,
}: PromptInputProps) => {
  return (
    <div className="mx-auto w-full max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-violet-600 p-3">
          <Sparkles className="h-6 w-6 text-white" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Trip Planner
          </h2>

          <p className="text-gray-400">
            Describe your dream trip.
          </p>
        </div>
      </div>

      <textarea
        rows={6}
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        placeholder="Plan a 5-day Goa trip for 6 friends under ₹30,000..."
        className="w-full rounded-2xl border border-white/10 bg-[#12121a] p-5 text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        {suggestions.map((item) => (
          <button
            key={item}
            onClick={() => onPromptChange(item)}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:border-violet-500 hover:bg-violet-600 hover:text-white"
          >
            {item}
          </button>
        ))}
      </div>

      <button
          onClick={onGenerate}
          disabled={!prompt.trim()}
          className="mt-8 w-full rounded-2xl bg-violet-600 py-4 text-lg font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
>
          Generate Trip
      </button>

    </div>
  );
};

export default PromptInput;