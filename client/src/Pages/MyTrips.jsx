
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Send, ArrowRight, CalendarDays } from "lucide-react";

import Sidebar from "../Components/Layout/Sidebar";
import Topbar from "../Components/Layout/Topbar";

import MyTripsHero from "../Components/MyTrips/MyTripsHero";
import TripFilters from "../Components/MyTrips/TripFilters";
import TripCard from "../Components/MyTrips/TripCard";
import TripSummary from "../Components/MyTrips/TripSummary";
import AdventureCard from "../Components/MyTrips/AdventureCard";
import TripDetailsModal from "../Components/MyTrips/TripDetailsModal";

import { myTripsData } from "../data/MyTrips";

function MyTrips() {
  const navigate = useNavigate();

  const [trips, setTrips] = useState(myTripsData);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedTrip, setSelectedTrip] = useState(null);

  const filteredTrips = useMemo(() => {
    if (activeFilter === "All") return trips;

    return trips.filter((trip) => trip.status === activeFilter);
  }, [trips, activeFilter]);

  const counts = {
    All: trips.length,
    Upcoming: trips.filter((trip) => trip.status === "Upcoming").length,
    Completed: trips.filter((trip) => trip.status === "Completed").length,
    Cancelled: trips.filter((trip) => trip.status === "Cancelled").length,
  };

  const handleCancel = (id) => {
    if (!window.confirm("Are you sure you want to cancel this trip?")) return;

    setTrips((current) =>
      current.map((trip) =>
        trip.id === id ? { ...trip, status: "Cancelled" } : trip
      )
    );
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this trip?")) return;

    setTrips((current) => current.filter((trip) => trip.id !== id));
  };

  const handleEdit = (trip) => {
    navigate(`/trip-planner?edit=${trip.id}`);
  };

  const handleBookAgain = (trip) => {
    navigate(
      `/trip-planner?destination=${encodeURIComponent(trip.location)}`
    );
  };

  const handleShare = async (trip) => {
    const shareText = `Check out my ${trip.title} trip to ${trip.location}!`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: trip.title,
          text: shareText,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        window.alert("Trip details copied to clipboard!");
      } else {
        window.alert(shareText);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        window.alert("Unable to share this trip.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFAF5]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="min-h-screen lg:ml-[214px]">
        <Topbar />

        <main className="space-y-6 p-4 sm:p-5 lg:p-6">
          {/* Hero */}
          <MyTripsHero />

          {/* Filters and Plan button */}
          <section className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <TripFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              counts={counts}
            />

            <Link
              to="/trip-planner"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#06442F] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#0b6342]"
            >
              <Send size={17} />
              Plan New Trip
            </Link>
          </section>

          {/* Trip cards and right sidebar */}
          <section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_315px]">
            <div className="space-y-4">
              {filteredTrips.length > 0 ? (
                filteredTrips.map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    onView={setSelectedTrip}
                    onEdit={handleEdit}
                    onCancel={handleCancel}
                    onDelete={handleDelete}
                    onBookAgain={handleBookAgain}
                    onShare={handleShare}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-[#D9D7CE] bg-white px-5 py-16 text-center">
                  <CalendarDays
                    size={42}
                    className="mx-auto text-[#07543B]"
                  />

                  <h3 className="mt-4 text-xl font-bold text-[#17252D]">
                    No {activeFilter === "All" ? "" : activeFilter.toLowerCase()} trips found
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Your trips will appear here when you add them.
                  </p>

                  <Link
                    to="/trip-planner"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#06442F] px-5 py-3 text-sm font-bold text-white"
                  >
                    Plan a New Trip
                    <ArrowRight size={17} />
                  </Link>
                </div>
              )}
            </div>

            <aside className="space-y-4">
              <TripSummary
                total={counts.All}
                upcoming={counts.Upcoming}
                completed={counts.Completed}
              />

              <AdventureCard />
            </aside>
          </section>
        </main>
      </div>

      {/* Trip details modal */}
      <TripDetailsModal
        trip={selectedTrip}
        onClose={() => setSelectedTrip(null)}
      />
    </div>
  );
}

export default MyTrips;
