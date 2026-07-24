import DashboardLayout from "@/layouts/DashboardLayout";

import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import OverviewCards from "@/components/dashboard/OverviewCards";
import RecentTrips from "@/components/dashboard/RecentTrips";
import QuickActions from "@/components/dashboard/QuickActions";
import AIInsights from "@/components/dashboard/AIInsights";
import WeatherCard from "@/components/dashboard/WeatherCard";

const Dashboard = () => {
  return (
    <DashboardLayout>

      <WelcomeBanner />

      <div className="mt-8">
        <OverviewCards />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">

        <AIInsights />

        <WeatherCard />

      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">

        <RecentTrips />

        <QuickActions />

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;