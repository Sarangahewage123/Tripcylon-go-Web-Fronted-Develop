import {
  startingLocations,
  travelerOptions,
  budgetOptions,
  tripPlannerContent,
} from "../../data/TripPlanner";
import TravelPreferences from "./TravelPreferences";

function TripDetailsForm({
  form,
  setForm,
  preferences,
  setPreferences,
  onFindTrip,
}) {
  const content = tripPlannerContent.tripDetails;

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onFindTrip?.();
  };

  return (
    <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-7">
        <span className="text-sm font-semibold text-emerald-600">
          Start Your Journey
        </span>
        <h2 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
          {content.title}
        </h2>
        <p className="mt-2 text-sm text-gray-500">{content.description}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            {content.name}
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder={content.namePlaceholder}
            maxLength={60}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              {content.location}
            </label>
            <select
              value={form.start}
              onChange={(event) => updateField("start", event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
            >
              <option value="">{content.locationPlaceholder}</option>
              {startingLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              {content.date}
            </label>
            <input
              type="date"
              value={form.startDate}
              min={new Date().toISOString().split("T")[0]}
              onChange={(event) =>
                updateField("startDate", event.target.value)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              {content.travelers}
            </label>
            <select
              value={form.travelers}
              onChange={(event) =>
                updateField("travelers", event.target.value)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
            >
              {travelerOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              {content.budget}
            </label>
            <select
              value={form.budget}
              onChange={(event) => updateField("budget", event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
            >
              {budgetOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <TravelPreferences
          preferences={preferences}
          onChange={setPreferences}
        />

        <button
          type="submit"
          className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          {content.findTrip}
        </button>
      </form>
    </section>
  );
}

export default TripDetailsForm;