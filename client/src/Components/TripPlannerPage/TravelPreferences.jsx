import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  preferenceOptions,
  tripPlannerContent,
} from "../../data/TripPlanner";

function TravelPreferences({ preferences = [], onChange }) {
  const [showAll, setShowAll] = useState(false);

  const visibleOptions = showAll
    ? preferenceOptions
    : preferenceOptions.slice(0, 5);

  const togglePreference = (id) => {
    const updated = preferences.includes(id)
      ? preferences.filter((item) => item !== id)
      : [...preferences, id];

    onChange(updated);
  };

  return (
    <div>
      <h3 className="mb-3 font-semibold text-slate-800">
        {tripPlannerContent.tripDetails.preferences}
      </h3>

      <div className="flex flex-wrap gap-2">
        {visibleOptions.map(({ id, label, icon: Icon }) => {
          const selected = preferences.includes(id);

          return (
            <button
              key={id}
              type="button"
              onClick={() => togglePreference(id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                selected
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-emerald-500 hover:text-emerald-700"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setShowAll((value) => !value)}
          className="inline-flex items-center gap-1 rounded-full border border-dashed border-emerald-500 px-4 py-2.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
        >
          {showAll ? "Show Less" : "More"}
          {showAll ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>
    </div>
  );
}

export default TravelPreferences;