
import { Eye, ShieldCheck, ChartNoAxesColumn } from "lucide-react";

function PrivacySettings({ settings, updatePrivacy }) {
  const fields = [
    {
      key: "profileVisibility",
      title: "Profile Visibility",
      description: "Let other users see your profile",
      icon: Eye,
      options: ["Only Me", "Friends", "Everyone"],
    },
    {
      key: "travelActivity",
      title: "Travel Activity",
      description: "Allow showing your travel activity",
      icon: ChartNoAxesColumn,
      options: ["Only Me", "Friends", "Everyone"],
    },
  ];

  return (
    <section
      id="privacy-section"
      className="scroll-mt-6 rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-3">
        <ShieldCheck
          size={25}
          className="fill-[#064B35] text-white"
        />

        <div>
          <h3 className="font-bold text-[#142B25]">
            Privacy Settings
          </h3>
          <p className="text-xs text-gray-500">
            Control your privacy and data.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <div
              key={field.key}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Icon
                  size={25}
                  className="shrink-0 fill-[#064B35] text-[#064B35]"
                />

                <div>
                  <h4 className="text-sm font-bold text-gray-800">
                    {field.title}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {field.description}
                  </p>
                </div>
              </div>

              <select
                value={settings.privacy[field.key]}
                onChange={(e) =>
                  updatePrivacy(field.key, e.target.value)
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-[#16834D] sm:w-[145px]"
              >
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PrivacySettings;
