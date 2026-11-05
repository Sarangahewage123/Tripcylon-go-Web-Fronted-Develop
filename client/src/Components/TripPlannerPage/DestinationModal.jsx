
import { useMemo, useState } from "react";
import { X, Search, Check } from "lucide-react";

import DestinationCard from "../DestinationPage/DestinationCard";

import {
  destinationData,
  destinationsContent,
} from "../../data/Destinations";

import { tripPlannerContent } from "../../data/TripPlanner";

function DestinationModal({
  open,
  onClose,
  selectedIds = [],
  onToggle,
  onDone,
}) {
  const [search, setSearch] = useState("");

  const content = tripPlannerContent.destinationModal;

  // Search original destinations
  const filteredDestinations = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return destinationData.filter((destination) =>
      `${destination.name} ${destination.region} ${destination.category} ${destination.description}`
        .toLowerCase()
        .includes(searchValue)
    );
  }, [search]);

  if (!open) return null;

  const handleClose = () => {
    setSearch("");
    onClose();
  };

  const handleDone = () => {
    setSearch("");
    onDone();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl bg-[#fffdf8] shadow-2xl">

        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 p-5 sm:p-6">

          <div>
            <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
              {content.title}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {content.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close destination selection"
            className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <X size={21} />
          </button>

        </div>

        {/* Modal Body */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">

          {/* Search */}
          <div className="relative mb-6">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={
                content.searchPlaceholder ||
                "Search destinations..."
              }
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />

          </div>

          {/* Destination Count */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">

            <h3 className="text-sm font-semibold text-emerald-950">
              {destinationsContent.grid.title}
            </h3>

            <p className="text-xs text-gray-500">
              {filteredDestinations.length} destinations available
            </p>

          </div>

          {/* Original Destination Cards */}
          {filteredDestinations.length > 0 ? (

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {filteredDestinations.map((destination, index) => {

                const isSelected = selectedIds.includes(
                  destination.id
                );

                return (
                  <div
                    key={destination.id}
                    className="flex flex-col"
                  >

                    {/* Original Destination Card - No Changes */}
                    <DestinationCard
                      destination={destination}
                      isFavorite={false}
                      onToggleFavorite={() => {}}
                      animationIndex={index}
                    />

                    {/* NEW: Select Button */}
                    <button
                      type="button"
                      onClick={() => onToggle(destination.id)}
                      aria-pressed={isSelected}
                      className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition duration-200 ${
                        isSelected
                          ? "border border-emerald-700 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                          : "bg-emerald-700 text-white hover:bg-emerald-800"
                      }`}
                    >

                      {isSelected ? (
                        <>
                          <Check size={17} />
                          Selected
                        </>
                      ) : (
                        <>
                          Select Destination
                        </>
                      )}

                    </button>

                  </div>
                );
              })}

            </div>

          ) : (

            <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">

              <Search
                size={30}
                className="mx-auto mb-3 text-gray-400"
              />

              <h3 className="font-semibold text-emerald-950">
                {destinationsContent.grid.emptyTitle}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {destinationsContent.grid.emptyDescription}
              </p>

            </div>

          )}

        </div>

        {/* Modal Footer */}
        <div className="flex shrink-0 flex-col gap-3 border-t border-gray-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

          <p className="text-sm text-gray-500">

            <span className="font-bold text-emerald-800">
              {selectedIds.length}
            </span>{" "}

            destinations selected

          </p>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 sm:flex-none"
            >
              {content.cancel}
            </button>

            <button
              type="button"
              onClick={handleDone}
              className="flex-1 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:flex-none"
            >
              {content.addSelected}
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default DestinationModal;
