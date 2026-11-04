import {
  CalendarDays,
  MapPin,
  Users,
  Pencil,
  Trash2,
  Compass,
} from "lucide-react";
import {
  tripPlannerContent,
  formatTripDate,
} from "../../data/TripPlanner";

function SavedTrips({ trips = [], onEdit, onDelete }) {
  const content = tripPlannerContent.savedTrips;

  return (
    <section className="py-8">
      <div className="mb-6">
        <span className="text-sm font-semibold text-emerald-600">
          Your Travel Plans
        </span>

        <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
          {content.title}
        </h2>
      </div>

      {trips.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-5 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
            <Compass size={30} className="text-emerald-600" />
          </div>

          <h3 className="mt-4 font-semibold text-slate-800">
            {content.emptyTitle}
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            {content.emptyDescription}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {trips.map((trip) => (
            <article
              key={trip.id}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold text-slate-800">
                    {trip.name || "My Sri Lankan Adventure"}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    Saved{" "}
                    {trip.createdAt
                      ? new Date(trip.createdAt).toLocaleDateString()
                      : ""}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Saved
                </span>
              </div>

              <div className="space-y-3 px-5 pb-5">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} className="text-emerald-600" />
                  <span>{trip.start || "Starting location not selected"}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CalendarDays size={16} className="text-emerald-600" />
                  <span>
                    {formatTripDate(trip.startDate) || "Date not selected"}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users size={16} className="text-emerald-600" />
                  <span>{trip.travelers || "Travelers not selected"}</span>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Destinations
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {trip.destinations?.length > 0 ? (
                      trip.destinations.map((destination, index) => (
                        <span
                          key={`${destination}-${index}`}
                          className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
                        >
                          {destination}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400">
                        No destinations added
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 border-t border-gray-100 bg-gray-50 p-4">
                <button
                  type="button"
                  onClick={() => onEdit(trip)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <Pencil size={15} />
                  {content.edit}
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(trip.id)}
                  aria-label={`Delete ${trip.name}`}
                  className="flex items-center justify-center rounded-xl border border-red-100 bg-white px-4 py-2.5 text-red-500 hover:bg-red-50"
                >
                  <Trash2 size={17} />
                  <span className="ml-2 text-sm font-semibold">
                    {content.delete}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default SavedTrips;