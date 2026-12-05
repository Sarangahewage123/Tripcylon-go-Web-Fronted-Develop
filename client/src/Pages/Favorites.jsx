
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Sidebar from "../Components/Layout/Sidebar";
import Topbar from "../Components/Layout/Topbar";

import FavoritesHero from "../Components/Favorites/FavoritesHero";
import FavoriteTabs from "../Components/Favorites/FavoriteTabs";
import FavoriteCard from "../Components/Favorites/FavoriteCard";
import ExplorePromo from "../Components/Favorites/ExplorePromo";
import FavoritesSummary from "../Components/Favorites/FavoritesSummary";

import {
  favoriteDestinations,
  favoriteExperiences,
} from "../data/Favorites";

function Favorites() {
  const [activeTab, setActiveTab] = useState("destinations");

  const [destinations, setDestinations] = useState(favoriteDestinations);
  const [experiences, setExperiences] = useState(favoriteExperiences);

  const currentItems =
    activeTab === "destinations" ? destinations : experiences;

  const handleRemove = (id) => {
    if (activeTab === "destinations") {
      setDestinations((previous) =>
        previous.filter((item) => item.id !== id)
      );
    } else {
      setExperiences((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }

    toast.success("Removed from your favorites");
  };

  const handleClearAll = () => {
    if (destinations.length === 0 && experiences.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear all your favorites?"
    );

    if (confirmed) {
      setDestinations([]);
      setExperiences([]);
      toast.success("All favorites have been cleared");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F3]">
      <Sidebar />

      <main className="min-h-screen lg:ml-[260px]">
        <Topbar />

        <div className="space-y-5 px-4 pb-8 pt-4 sm:px-6 lg:px-8">
          <FavoritesHero />

          <FavoriteTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            destinationCount={destinations.length}
            experienceCount={experiences.length}
          />

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(230px,1fr)]">
            <div>
              {currentItems.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                  {currentItems.map((item) => (
                    <FavoriteCard
                      key={item.id}
                      item={item}
                      onRemove={handleRemove}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">
                  <span className="text-5xl">♡</span>
                  <h3 className="mt-3 text-xl font-bold text-gray-800">
                    No Favorites Yet
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    You haven't saved any{" "}
                    {activeTab === "destinations"
                      ? "destinations"
                      : "experiences"}{" "}
                    yet. Explore Sri Lanka and save your favorite places.
                  </p>
                  <a
                    href={
                      activeTab === "destinations"
                        ? "/destinations"
                        : "/experiences"
                    }
                    className="mt-5 rounded-full bg-[#064B35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#043C2A]"
                  >
                    Explore Now
                  </a>
                </div>
              )}
            </div>

            <div className="hidden xl:block">
              <ExplorePromo />
            </div>
          </div>

          <div className="xl:hidden">
            <ExplorePromo />
          </div>

          <FavoritesSummary
            destinationCount={destinations.length}
            experienceCount={experiences.length}
            savedTrips={6}
            onClear={handleClearAll}
          />
        </div>
      </main>

      <ToastContainer position="bottom-right" autoClose={2500} />
    </div>
  );
}

export default Favorites;
