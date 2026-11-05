
import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";

// Reuse existing Destinations page data
import { destinationData } from "../../data/Destinations";

// Reuse existing Destinations page card
import DestinationCard from "../DestinationPage/DestinationCard";

// Existing Trip Planner content
import { tripPlannerContent } from "../../data/TripPlanner";

export default function DestinationSelection({
  selectedIds = [],
  onToggle,
  onViewAll,
}) {
  const [search, setSearch] = useState("");

  const content = tripPlannerContent.destinations;

  // Search existing destination data
  const filteredDestinations = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return destinationData.filter((destination) =>
      `${destination.name} ${destination.region} ${destination.category}`
        .toLowerCase()
        .includes(searchValue)
    );
  }, [search]);

  return (
    <section>
      {/* Section Heading */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-sm font-semibold text-emerald-600">
            Discover Sri Lanka
          </span>

          <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            {content.title}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {content.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900"
        >
          {content.viewAll}
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={content.searchPlaceholder}
          className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
        />
      </div>

      {/* Destination Cards - Show 6 cards */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredDestinations.slice(0, 8).map((destination, index) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              isFavorite={selectedIds.includes(destination.id)}
              onToggleFavorite={onToggle}
              animationIndex={index}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
          <p className="text-sm text-gray-500">
            {content.empty}
          </p>
        </div>
      )}
    </section>
  );
}
