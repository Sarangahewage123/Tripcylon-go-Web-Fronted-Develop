
import { UserRound } from "lucide-react";

function PersonalInformation({ profile, updateProfile, isEditing }) {
  const fields = [
    { label: "Full Name", key: "fullName", type: "text" },
    { label: "Email Address", key: "email", type: "email" },
    { label: "Phone Number", key: "phone", type: "tel" },
    { label: "Date of Birth", key: "dateOfBirth", type: "date" },
  ];

  return (
    <section className="rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm">
      <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-[#102D24]">
        <UserRound size={24} className="fill-[#064B35] text-[#064B35]" />
        Personal Information
      </h3>

      <div className="divide-y divide-gray-100">
        {fields.map((field) => (
          <div
            key={field.key}
            className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[38%_62%] sm:items-center sm:gap-3"
          >
            <label className="text-sm text-gray-500">
              {field.label}
            </label>

            {isEditing ? (
              <input
                type={field.type}
                value={profile[field.key]}
                onChange={(e) => updateProfile(field.key, e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#16834D] focus:ring-2 focus:ring-[#16834D]/10"
              />
            ) : (
              <span className="break-words text-sm font-semibold text-gray-800">
                {field.key === "dateOfBirth"
                  ? new Date(`${profile.dateOfBirth}T00:00:00`).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                  : profile[field.key]}
              </span>
            )}
          </div>
        ))}

        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[38%_62%] sm:items-center sm:gap-3">
          <label className="text-sm text-gray-500">Gender</label>

          {isEditing ? (
            <select
              value={profile.gender}
              onChange={(e) => updateProfile("gender", e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#16834D]"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
              <option>Prefer not to say</option>
            </select>
          ) : (
            <span className="text-sm font-semibold text-gray-800">
              {profile.gender}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

export default PersonalInformation;
 