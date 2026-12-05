
import { MapPin, Star, BookmarkPlus } from "lucide-react";

function FavoriteTabs({ activeTab, setActiveTab, destinationCount, experienceCount }) {
  const tabs = [
    {
      id: "destinations",
      label: `Destinations (${destinationCount})`,
      icon: MapPin,
    },
    {
      id: "experiences",
      label: `Experiences (${experienceCount})`,
      icon: Star,
    },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-[#064B35] text-white shadow-sm"
                  : "border border-gray-200 bg-white text-gray-800 hover:border-[#064B35] hover:text-[#064B35]"
              }`}
            >
              <Icon size={19} fill={tab.id === "experiences" ? "currentColor" : "none"} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => window.location.href = "/destinations"}
        className="flex items-center gap-2 rounded-full border border-[#064B35] px-5 py-3 text-sm font-semibold text-[#064B35] transition hover:bg-[#064B35] hover:text-white"
      >
        <BookmarkPlus size={19} />
        Add to Favorites
      </button>
    </div>
  );
}

export default FavoriteTabs;
