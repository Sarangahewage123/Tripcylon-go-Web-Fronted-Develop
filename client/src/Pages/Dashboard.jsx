
import { useState } from "react";

import Sidebar from "../Components/layout/Sidebar";
import Topbar from "../Components/layout/Topbar";

import DashboardHero from "../Components/Dashboard/DashboardHero";
import DashboardStats from "../Components/Dashboard/DashboardStats";
import UpcomingTrips from "../Components/Dashboard/UpcomingTrips";
import RecentActivities from "../Components/Dashboard/RecentActivities";
import FavoriteDestinations from "../Components/Dashboard/FavoriteDestinations";
import QuickActions from "../Components/Dashboard/QuickActions";
import TravelRecommendation from "../Components/Dashboard/TravelRecommendation";

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FCFAF5]">

      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Sidebar */}
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />

          <div className="fixed inset-y-0 left-0 z-50 w-[214px] lg:hidden">
            <div className="relative h-full">
              <Sidebar />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="absolute right-3 top-4 rounded-lg p-2 text-white lg:hidden"
                aria-label="Close sidebar"
              >
                ✕
              </button>
            </div>
          </div>
        </>
      )}

      {/* Main Content */}
      <div className="min-h-screen lg:ml-[214px]">

        <Topbar
          onMenuClick={() => setMenuOpen(!menuOpen)}
          menuOpen={menuOpen}
        />

        <main className="space-y-5 p-4 sm:p-5 lg:p-6">

          {/* Welcome Hero */}
          <DashboardHero />

          {/* Statistics */}
          <DashboardStats />

          {/* Upcoming Trips + Recent Activities */}
          <div className="grid grid-cols-1 gap-4 2xl:grid-cols-2">
            <UpcomingTrips />
            <RecentActivities />
          </div>

          {/* Favorites + Quick Actions + Recommendation */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 2xl:grid-cols-[1.15fr_0.85fr]">

            <FavoriteDestinations />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <QuickActions />
              <TravelRecommendation />
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

export default Dashboard;
