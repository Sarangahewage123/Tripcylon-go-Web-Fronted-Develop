
import { useMemo, useState } from "react";
import { X, Search } from "lucide-react";
import { experiencesContent } from "../../data/Experiences";
import ExperienceCard from "../ExperiencesPage/ExperienceCard";

function AddActivityModal({
  open,
  onClose,
  onAdd,
  existingItems = [],
}) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("");

  const experiences = experiencesContent.experiences;

  const filteredExperiences = useMemo(() => {
    const query = search.trim().toLowerCase();

    return experiences.filter((experience) =>
      `${experience.title} ${experience.location} ${experience.region} ${experience.categoryLabel}`
        .toLowerCase()
        .includes(query)
    );
  }, [search, experiences]);

  if (!open) return null;

  const alreadyAdded = (id) =>
    existingItems.some(
      (item) => item.experienceId === id
    );

  const handleClose = () => {
    setSearch("");
    setSelectedId("");
    onClose();
  };

  const handleAdd = () => {
    const experience = experiences.find(
      (item) => item.id === selectedId
    );

    if (!experience || alreadyAdded(experience.id)) return;

    onAdd(experience);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-[105] flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Add Experience
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Choose an experience to add to your itinerary.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="p-5 pb-2">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search experiences..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Experience Cards */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">

          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              Popular Experiences
            </p>

            <span className="text-xs text-gray-500">
              {filteredExperiences.length} experiences
            </span>
          </div>

          {filteredExperiences.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {filteredExperiences.map((experience) => {
                const isAdded = alreadyAdded(experience.id);

                return (
                  <ExperienceCard
                    key={experience.id}
                    experience={experience}
                    selectionMode
                    isSelected={selectedId === experience.id}
                    isDisabled={isAdded}
                    onSelect={() =>
                      setSelectedId(experience.id)
                    }
                  />
                );
              })}

            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-200 py-12 text-center">
              <p className="text-sm text-gray-500">
                No experiences found.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 p-5">

          <p className="text-sm text-gray-500">
            {selectedId
              ? "1 experience selected"
              : "Select an experience"}
          </p>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!selectedId}
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add Experience
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default AddActivityModal;
