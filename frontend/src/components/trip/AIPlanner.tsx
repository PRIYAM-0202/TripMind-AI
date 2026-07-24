import { useState } from "react";

import PromptInput from "./PromptInput";
import LoadingState from "./LoadingState";
import TripPreview from "./TripPreview";

const AIPlanner = () => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [trip, setTrip] = useState<any>(null);

  const generateTrip = () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setTrip(null);

    setTimeout(() => {
      setTrip({
        title: "Goa Friends Trip",
        destination: "Goa",
        duration: "5 Days",
        members: "6 People",
        budget: "₹30,000",
      });

      setLoading(false);
    }, 2500);
  };

  return (
    <div className="space-y-8">
      <PromptInput
        prompt={prompt}
        onPromptChange={setPrompt}
        onGenerate={generateTrip}
      />

      {loading && <LoadingState />}

      {trip && <TripPreview trip={trip} />}
    </div>
  );
};

export default AIPlanner;