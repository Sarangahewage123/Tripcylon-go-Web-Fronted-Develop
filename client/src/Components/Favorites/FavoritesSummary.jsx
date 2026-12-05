
import { Star, Heart, BriefcaseBusiness, Trash2 } from "lucide-react";

function FavoritesSummary({
  destinationCount,
  experienceCount,
  savedTrips = 6,
  onClear,
}) {
  const stats = [
    {
      icon: Star,
      value: destinationCount,
      label: "Favorite Places",
    },
    {
      icon: Heart,
      value: experienceCount,
      label: "Favorite Experiences",
    },
    {
      icon: BriefcaseBusiness,
      value: savedTrips,
      label: "Saved Trips",
    },
  ];

  return (
    <section className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#E4E8DC] bg-[#F1F3E8] px-5 py-5 shadow-sm lg:flex-row lg:px-8">
      <div className="grid w-full flex-1 grid-cols-1 gap-5 sm:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className={`flex items-center justify-center gap-4 ${
                index !== 0 ? "sm:border-l sm:border-[#AEB9A8]" : ""
              }`}
            >
              <Icon
                size={34}
                className="fill-[#064B35] text-[#064B35]"
              />
              <div>
                <p className="text-2xl font-extrabold text-[#102D24]">
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-[#263B32]">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={onClear}
        disabled={destinationCount + experienceCount === 0}
        className="flex shrink-0 items-center gap-2 rounded-full border border-red-200 bg-[#E2F0D8] px-6 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 size={18} />
        Clear All Favorites
      </button>
    </section>
  );
}

export default FavoritesSummary;
