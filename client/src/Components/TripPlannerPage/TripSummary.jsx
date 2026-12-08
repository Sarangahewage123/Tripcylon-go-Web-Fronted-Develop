import {
  CalendarDays,
  MapPin,
  Users,
  Wallet,
  Heart,
} from "lucide-react";
import {
  destinations,
  preferenceOptions,
  tripPlannerContent,
  formatTripDate,
} from "../../data/TripPlanner";

function TripSummary({ form, preferences = [], days = [], onSave, onBack }) {
  const content = tripPlannerContent.summary;

  const totalActivities = days.reduce(
    (total, day) => total + day.items.length,
    0
  );

  const getDestination = (item) =>
    destinations.find(
      (destination) => destination.id === item.destinationId
    );

  const preferenceLabels = preferences.map((id) => {
    const option = preferenceOptions.find((item) => item.id === id);
    return option?.label || id;
  });

  return (
    <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-7">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Trip Overview
        </span>

        <h2 className="mt-3 text-2xl font-bold text-slate-800">
          {form.name || "My Sri Lankan Adventure"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">{content.description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
          <MapPin className="text-emerald-600" size={21} />
          <div>
            <p className="text-xs text-gray-500">Starting Location</p>
            <p className="font-semibold text-slate-700">
              {form.start || "Not selected"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
          <CalendarDays className="text-emerald-600" size={21} />
          <div>
            <p className="text-xs text-gray-500">Travel Date</p>
            <p className="font-semibold text-slate-700">
              {formatTripDate(form.startDate) || "Not selected"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
          <Users className="text-emerald-600" size={21} />
          <div>
            <p className="text-xs text-gray-500">Travelers</p>
            <p className="font-semibold text-slate-700">
              {form.travelers}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
          <Wallet className="text-emerald-600" size={21} />
          <div>
            <p className="text-xs text-gray-500">Budget</p>
            <p className="font-semibold capitalize text-slate-700">
              {form.budget}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7">
        <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
          <Heart size={18} className="text-emerald-600" />
          Travel Preferences
        </h3>

        <div className="flex flex-wrap gap-2">
          {preferenceLabels.length > 0 ? (
            preferenceLabels.map((label) => (
              <span
                key={label}
                className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm text-emerald-700"
              >
                {label}
              </span>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              No preferences selected.
            </p>
          )}
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-slate-800">Your Itinerary</h3>
          <span className="text-sm text-gray-500">
            {days.length} days · {totalActivities} activities
          </span>
        </div>

        <div className="space-y-4">
          {days.map((day, index) => (
            <div
              key={day.id}
              className="rounded-xl border border-gray-100 p-4"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700">
                  DAY {index + 1}
                </span>

                {day.date && (
                  <span className="text-xs text-gray-500">
                    {formatTripDate(day.date)}
                  </span>
                )}
              </div>

              {day.items.length > 0 ? (
                <div className="space-y-3">
                  {day.items.map((item) => {
                    const destination = getDestination(item);

                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-3"
                      >
                        {destination?.image && (
                          <img
                            src={destination.image}
                            alt={destination.name}
                            className="h-12 w-14 rounded-lg object-cover"
                          />
                        )}

                        <div>
                          <p className="text-sm font-semibold text-slate-700">
                            {destination?.name || item.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {destination?.region || item.region}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-gray-400">
                  No activities added to this day.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
        >
          {content.back}
        </button>

        <button
          type="button"
          onClick={onSave}
          className="rounded-xl bg-emerald-600 px-7 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          {content.save}
        </button>
      </div>
    </section>
  );
}

export default TripSummary;