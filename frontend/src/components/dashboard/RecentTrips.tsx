const trips = [
  {
    name: "Goa Trip",
    members: 6,
    budget: "₹30,000",
  },
  {
    name: "Rishikesh",
    members: 5,
    budget: "₹18,000",
  },
  {
    name: "Manali",
    members: 8,
    budget: "₹55,000",
  },
];

const RecentTrips = () => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Recent Trips
      </h2>

      <div className="space-y-4">

        {trips.map((trip) => (
          <div
            key={trip.name}
            className="flex items-center justify-between rounded-2xl bg-black/20 p-4"
          >
            <div>

              <h3 className="font-semibold text-white">
                {trip.name}
              </h3>

              <p className="text-sm text-gray-400">
                {trip.members} Members
              </p>

            </div>

            <span className="font-bold text-violet-400">
              {trip.budget}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
};

export default RecentTrips;