
import {
  Plus,
  MapPin,
  CalendarDays,
  Trash2,
  RotateCcw,
} from "lucide-react";

import {
  tripPlannerContent,
  getDestinationById,
} from "../../data/TripPlanner";

function TripItinerary({
  days = [],
  activeDay,
  setActiveDay,
  onAddDay,
  onAddDestination,
  onAddActivity,
  onRemoveActivity,
  onReset,
}) {
  const content = tripPlannerContent.itinerary;
  const currentDay = days[activeDay];

  // Get destination object
  const getDestination = (item) => {
    if (item.destination && typeof item.destination === "object") {
      return item.destination;
    }

    if (item.destinationId) {
      return getDestinationById(item.destinationId);
    }

    if (item.destination) {
      return getDestinationById(item.destination);
    }

    return null;
  };

  // Get activity name
  const getName = (item) =>
    item.experience?.title ||
    getDestination(item)?.name ||
    item.name ||
    "Activity";

  // Get activity image
  const getImage = (item) =>
    item.experience?.image ||
    getDestination(item)?.image ||
    item.image ||
    "";

  // Get activity region
  const getRegion = (item) => {
    if (item.experience) {
      return `${item.experience.location}, ${item.experience.region}`;
    }

    return getDestination(item)?.region || item.region || "";
  };

  // Check activity type
  const isExperience = (item) =>
    Boolean(item.experienceId || item.type === "experience");

  return (
    <section className="py-10">

      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-sm font-semibold text-emerald-600">
            Plan Your Journey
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
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
        >
          <RotateCcw size={15} />
          {content.reset}
        </button>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">

        {/* Day Tabs */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <div className="flex flex-1 flex-wrap gap-2">
            {days.map((day, index) => (
              <button
                key={day.id}
                type="button"
                onClick={() => setActiveDay(index)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeDay === index
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                Day {index + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onAddDay}
            className="inline-flex items-center gap-2 rounded-xl border border-dashed border-emerald-500 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            <Plus size={16} />
            {content.addDay}
          </button>
        </div>

        {currentDay ? (
          <>

            {/* Current Day Header */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-bold text-slate-800">
                  Day {activeDay + 1} Activities
                </h3>

                {currentDay.date && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
                    <CalendarDays size={13} />

                    {new Date(
                      `${currentDay.date}T00:00:00`
                    ).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {currentDay.items.length} Activities
              </span>
            </div>

            {/* Itinerary Items */}
            {currentDay.items.length > 0 ? (
              <div className="space-y-3">
                {currentDay.items.map((item, index) => {
                  const image = getImage(item);
                  const name = getName(item);

                  return (
                    <div
                      key={item.id || `${name}-${index}`}
                      className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 sm:gap-4"
                    >

                      {/* Destination Image */}
                      {image ? (
                        <img
                          src={image}
                          alt={name}
                          loading="lazy"
                          className="h-16 w-20 shrink-0 rounded-lg object-cover"
                          onError={(e) => {
                            console.error(
                              `Failed to load image for ${name}:`,
                              image
                            );

                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
                          <MapPin className="text-emerald-600" />
                        </div>
                      )}

                      {/* Destination Details */}
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-800">
                          {name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {getRegion(item)}
                        </p>

                        <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                          {isExperience(item)
                            ? "Experience"
                            : "Destination"}
                        </span>
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveActivity(activeDay, index)
                        }
                        aria-label={`Remove ${name}`}
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl bg-gray-50 px-5 py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                  <MapPin
                    size={25}
                    className="text-emerald-600"
                  />
                </div>

                <h4 className="mt-4 font-semibold text-slate-800">
                  {content.emptyTitle}
                </h4>

                <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
                  {content.emptyDescription}
                </p>
              </div>
            )}

            {/* Add Buttons */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onAddDestination}
                className="flex items-center justify-center gap-2 rounded-xl border border-emerald-600 px-4 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                <MapPin size={17} />
                {content.addDestination}
              </button>

              <button
                type="button"
                onClick={onAddActivity}
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <Plus size={17} />
                Add Experience
              </button>
            </div>

          </>
        ) : (
          <div className="py-10 text-center">
            <p className="text-sm text-gray-500">
              No itinerary days available. Add a day to get started.
            </p>

            <button
              type="button"
              onClick={onAddDay}
              className="mt-4 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Add First Day
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default TripItinerary;
