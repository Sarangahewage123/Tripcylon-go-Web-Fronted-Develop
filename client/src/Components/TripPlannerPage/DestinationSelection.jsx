import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import {
  destinations,
  tripPlannerContent,
} from "../../data/TripPlanner";
import DestinationCard from "./DestinationCard";

function DestinationSelection({ selectedIds = [], onToggle, onViewAll }) {
  const [search, setSearch] = useState("");
  const content = tripPlannerContent.destinations;

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) =>
      `${destination.name} ${destination.region} ${destination.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-sm font-semibold text-emerald-600">
            Discover Sri Lanka
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
            {content.title}
          </h2>
          <p className="mt-2 text-sm text-gray-500">{content.description}</p>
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

      {filteredDestinations.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.slice(0, 6).map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              selected={selectedIds.includes(destination.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-gray-50 py-10 text-center text-sm text-gray-500">
          {content.empty}
        </p>
      )}
    </section>
  );
}

export default DestinationSelection;