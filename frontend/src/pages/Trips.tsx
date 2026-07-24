import DashboardLayout from "@/layouts/DashboardLayout";
import TripBot from "@/components/tripbot/TripBot";

const Trips = () => {
  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">
        <TripBot />
      </div>
    </DashboardLayout>
  );
};

export default Trips;