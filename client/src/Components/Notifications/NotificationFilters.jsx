
import {
  Bell,
  Plane,
  Tag,
  Info,
  MessageSquare,
  CheckCheck,
} from "lucide-react";

const filterIcons = {
  all: Bell,
  trip: Plane,
  offers: Tag,
  account: Info,
  messages: MessageSquare,
};

function NotificationFilters({
  activeFilter,
  setActiveFilter,
  unreadCount,
  onMarkAllRead,
}) {
  const filters = [
    { id: "all", label: `All (${unreadCount})` },
    { id: "trip", label: "Trip Updates" },
    { id: "offers", label: "Offers & Deals" },
    { id: "account", label: "Account Alerts" },
    { id: "messages", label: "Messages" },
  ];

  return (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((filter) => {
          const Icon = filterIcons[filter.id];
          const active = activeFilter === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition sm:px-5 ${
                active
                  ? "bg-[#064B35] text-white shadow-sm"
                  : "border border-[#E7E7DD] bg-white text-gray-700 hover:border-[#064B35] hover:text-[#064B35]"
              }`}
            >
              <Icon size={19} fill={filter.id === "all" || filter.id === "trip" ? "currentColor" : "none"} />
              {filter.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onMarkAllRead}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#064B35] bg-white px-5 py-3 text-sm font-semibold text-[#064B35] transition hover:bg-[#064B35] hover:text-white"
      >
        <CheckCheck size={19} />
        Mark All as Read
      </button>
    </div>
  );
}

export default NotificationFilters;
