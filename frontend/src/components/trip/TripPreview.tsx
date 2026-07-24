import { Calendar, IndianRupee, MapPin, Users } from "lucide-react";

interface TripPreviewProps {
  trip: {
    title: string;
    destination: string;
    duration: string;
    members: string;
    budget: string;
  };
}

const TripPreview = ({ trip }: TripPreviewProps) => {
  return (
    <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <div className="mb-8">
        <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-400">
          AI Draft Ready
        </span>

        <h1 className="mt-5 text-4xl font-bold text-white">
          {trip.title}
        </h1>

        <p className="mt-2 text-gray-400">
          This is an AI-generated draft. Everyone can edit it before confirming.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">

        <div className="rounded-2xl border border-white/10 bg-[#12121a] p-5">
          <MapPin className="mb-3 text-violet-400" />
          <p className="text-gray-400">Destination</p>
          <h3 className="text-xl font-semibold text-white">
            {trip.destination}
          </h3>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#12121a] p-5">
          <Calendar className="mb-3 text-violet-400" />
          <p className="text-gray-400">Duration</p>
          <h3 className="text-xl font-semibold text-white">
            {trip.duration}
          </h3>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#12121a] p-5">
          <Users className="mb-3 text-violet-400" />
          <p className="text-gray-400">Members</p>
          <h3 className="text-xl font-semibold text-white">
            {trip.members}
          </h3>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#12121a] p-5">
          <IndianRupee className="mb-3 text-violet-400" />
          <p className="text-gray-400">Estimated Budget</p>
          <h3 className="text-xl font-semibold text-white">
            {trip.budget}
          </h3>
        </div>

      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-[#12121a] p-6">
        <h2 className="mb-4 text-2xl font-semibold text-white">
          AI Suggestions
        </h2>

        <ul className="space-y-3 text-gray-300">
          <li>✔ Book hotels 2 weeks in advance.</li>
          <li>✔ Rent scooters instead of taxis.</li>
          <li>✔ Visit Baga Beach before sunset.</li>
          <li>✔ Keep ₹3,000 as emergency buffer.</li>
        </ul>
      </div>

    </div>
  );
};

export default TripPreview;