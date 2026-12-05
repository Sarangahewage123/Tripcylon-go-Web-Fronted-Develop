
import { Star, Mountain, Heart, MapPin } from "lucide-react";

function PreferenceGroup({ title, icon: Icon, items, options, onToggle, isEditing }) {
  return (
    <div className="min-w-0 flex-1 px-3 py-3 text-center">
      <Icon size={27} className="mx-auto mb-2 fill-[#064B35] text-[#064B35]" />
      <h4 className="mb-2 text-sm font-bold text-gray-800">{title}</h4>

      {isEditing ? (
        <div className="flex flex-wrap justify-center gap-1.5">
          {options.map((option) => {
            const selected = items.includes(option);

            return (
              <button
                type="button"
                key={option}
                onClick={() => onToggle(option)}
                className={`rounded-full border px-2 py-1 text-xs transition ${
                  selected
                    ? "border-[#064B35] bg-[#064B35] text-white"
                    : "border-gray-300 bg-white text-gray-600 hover:border-[#064B35]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-xs leading-5 text-gray-700">
          {items.length ? items.join(", ") : "Not selected"}
        </p>
      )}
    </div>
  );
}

function TravelPreferences({ profile, updatePreference, isEditing }) {
  const preferenceOptions = {
    travelStyles: ["Nature", "Adventure", "Cultural", "Relaxation", "Luxury"],
    interests: ["Beaches", "History", "Wildlife", "Food", "Photography"],
    preferredDestinations: [
      "Sigiriya",
      "Ella",
      "Galle",
      "Kandy",
      "Nuwara Eliya",
      "Mirissa",
    ],
  };

  return (
    <section className="rounded-2xl border border-[#E5E8DF] bg-gradient-to-br from-white to-[#EAF4E7] p-5 shadow-sm">
      <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-[#102D24]">
        <Star size={24} className="fill-[#064B35] text-[#064B35]" />
        Travel Preferences
      </h3>

      <div className="flex flex-col divide-y divide-[#B8C9B6] sm:flex-row sm:divide-x sm:divide-y-0">
        <PreferenceGroup
          title="Travel Styles"
          icon={Mountain}
          items={profile.travelStyles}
          options={preferenceOptions.travelStyles}
          onToggle={(value) => updatePreference("travelStyles", value)}
          isEditing={isEditing}
        />

        <PreferenceGroup
          title="Interests"
          icon={Heart}
          items={profile.interests}
          options={preferenceOptions.interests}
          onToggle={(value) => updatePreference("interests", value)}
          isEditing={isEditing}
        />

        <PreferenceGroup
          title="Preferred Destinations"
          icon={MapPin}
          items={profile.preferredDestinations}
          options={preferenceOptions.preferredDestinations}
          onToggle={(value) =>
            updatePreference("preferredDestinations", value)
          }
          isEditing={isEditing}
        />
      </div>

      {isEditing && (
        <p className="mt-3 text-center text-xs text-gray-500">
          Select or deselect options to update your preferences.
        </p>
      )}
    </section>
  );
}

export default TravelPreferences;
