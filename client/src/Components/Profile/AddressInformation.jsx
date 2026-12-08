
import { MapPin } from "lucide-react";

function AddressInformation({ profile, updateProfile, isEditing }) {
  const fields = [
    { label: "Country", key: "country" },
    { label: "City", key: "city" },
    { label: "Address", key: "address" },
  ];

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm">
      <div className="pointer-events-none absolute bottom-0 right-0 h-full w-1/3 bg-gradient-to-l from-[#E8F3E7] to-transparent" />

      <div className="relative z-10">
        <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-[#102D24]">
          <MapPin size={25} className="fill-[#064B35] text-[#064B35]" />
          Address Information
        </h3>

        <div className="divide-y divide-gray-100">
          {fields.map((field) => (
            <div
              key={field.key}
              className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[35%_65%] sm:items-start sm:gap-3"
            >
              <label className="text-sm text-gray-500">
                {field.label}
              </label>

              {isEditing ? (
                <input
                  value={profile[field.key]}
                  onChange={(e) => updateProfile(field.key, e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#16834D]"
                />
              ) : (
                <span className="break-words text-sm font-semibold text-gray-800">
                  {field.key === "country" && "🇱🇰 "}
                  {profile[field.key]}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AddressInformation;
