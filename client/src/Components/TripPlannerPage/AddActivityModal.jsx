import { useMemo, useState } from "react";
import { X, Search, MapPin, Plus } from "lucide-react";
import {
  destinations,
  tripPlannerContent,
} from "../../data/TripPlanner";

function AddActivityModal({
  open,
  onClose,
  onAdd,
  existingItems = [],
}) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const content = tripPlannerContent.addActivityModal;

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
    setSelectedId("");
    onClose();
  };

  const handleAdd = () => {
    const destination = destinations.find(
      (item) => item.id === selectedId
    );

    if (!destination) return;

    onAdd(destination);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[105] flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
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

          <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
            {filteredDestinations.map((destination) => {
              const alreadyAdded = existingItems.some(
                (item) => item.destinationId === destination.id
              );

              return (
                <button
                  type="button"
                  key={destination.id}
                  disabled={alreadyAdded}
                  onClick={() => setSelectedId(destination.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                    selectedId === destination.id
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 hover:border-emerald-300"
                  } ${alreadyAdded ? "cursor-not-allowed opacity-50" : ""}`}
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
                    <p className="mt-1 text-xs text-emerald-700">
                      {alreadyAdded
                        ? "Already added to this day"
                        : destination.duration}
                    </p>
                  </div>

                  {selectedId === destination.id && (
                    <span className="text-sm font-semibold text-emerald-600">
                      Selected
                    </span>
                  )}
                </button>
              );
            })}

            {filteredDestinations.length === 0 && (
              <p className="py-8 text-center text-sm text-gray-500">
                No destinations found.
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-100 p-5">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            {content.cancel}
          </button>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!selectedId}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={16} />
            {content.add}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddActivityModal;