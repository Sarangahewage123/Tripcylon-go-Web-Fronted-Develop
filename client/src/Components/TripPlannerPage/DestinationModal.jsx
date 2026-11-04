import { useMemo, useState } from "react";
import { X, Search, MapPin, Check } from "lucide-react";
import {
  destinations,
  tripPlannerContent,
} from "../../data/TripPlanner";

function DestinationModal({
  open,
  onClose,
  selectedIds = [],
  onToggle,
  onDone,
}) {
  const [search, setSearch] = useState("");
  const content = tripPlannerContent.destinationModal;

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) =>
      `${destination.name} ${destination.region} ${destination.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {content.title}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {content.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5">
          <div className="relative mb-4">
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

          <div className="max-h-[52vh] space-y-3 overflow-y-auto pr-1">
            {filteredDestinations.map((destination) => {
              const selected = selectedIds.includes(destination.id);

              return (
                <button
                  type="button"
                  key={destination.id}
                  onClick={() => onToggle(destination.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                    selected
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-emerald-300"
                  }`}
                >
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-16 w-20 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-800">
                      {destination.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={13} />
                      {destination.region}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {destination.category}
                    </p>
                  </div>

                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${
                      selected
                        ? "bg-emerald-600 text-white"
                        : "border border-gray-300 text-transparent"
                    }`}
                  >
                    <Check size={15} />
                  </span>
                </button>
              );
            })}

            {filteredDestinations.length === 0 && (
              <p className="py-8 text-center text-sm text-gray-500">
                {tripPlannerContent.destinations.empty}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 p-5">
          <span className="text-sm text-gray-500">
            {selectedIds.length} selected
          </span>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              {content.cancel}
            </button>

            <button
              type="button"
              onClick={handleDone}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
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