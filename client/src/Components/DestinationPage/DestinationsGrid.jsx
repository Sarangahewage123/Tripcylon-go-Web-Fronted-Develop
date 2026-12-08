
import { LayoutGrid, List, MapPin } from "lucide-react";
import { destinationsContent } from "../../data/Destinations";
import DestinationCard from "./DestinationCard";
import Pagination from "../Pagination";

export default function DestinationsGrid({
  destinations,
  favorites,
  onToggleFavorite,
  view,
  setView,
  onClearFilters,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) {
  const { grid } = destinationsContent;

  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 pt-7 lg:px-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            <span className="h-0.5 w-4 bg-emerald-700" />
            {grid.eyebrow}
          </p>

          <h2 className="mt-2 font-serif text-3xl font-bold text-emerald-950 sm:text-4xl">
            {grid.title}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <p className="text-xs text-gray-500">
            Showing {totalItems} destinations
          </p>

          <div className="flex gap-1">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
              className={`rounded-md p-2 ${
                view === "grid"
                  ? "bg-emerald-100 text-emerald-900"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <LayoutGrid size={18} />
            </button>

            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
              className={`rounded-md p-2 ${
                view === "list"
                  ? "bg-emerald-100 text-emerald-900"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {destinations.length > 0 ? (
        <>
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
                : "grid grid-cols-1 gap-4"
            }
          >
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                isFavorite={favorites.includes(destination.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={onPageChange}
          />
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-emerald-900/20 bg-white/70 px-5 py-14 text-center">
          <MapPin size={34} className="mx-auto text-emerald-700" />

          <h3 className="mt-4 font-serif text-xl font-bold text-emerald-950">
            {grid.emptyTitle}
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            {grid.emptyDescription}
          </p>

          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
          >
            {grid.clearButton}
          </button>
        </div>
      )}
    </section>
  );
}
