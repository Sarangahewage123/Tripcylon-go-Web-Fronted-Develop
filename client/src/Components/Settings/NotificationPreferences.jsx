
import {
  Bell,
  Plane,
  Tag,
  Mail,
} from "lucide-react";

const preferences = [
  {
    key: "tripUpdates",
    title: "Trip Updates",
    description: "Get notified about your trips and bookings",
    icon: Plane,
  },
  {
    key: "offersDeals",
    title: "Offers & Deals",
    description: "Receive exclusive travel offers",
    icon: Tag,
  },
  {
    key: "accountAlerts",
    title: "Account Alerts",
    description: "Important account updates",
    icon: Bell,
  },
  {
    key: "messages",
    title: "Messages",
    description: "Get messages from TripCylon Go",
    icon: Mail,
  },
];

function NotificationPreferences({ settings, updateNotification }) {
  return (
    <section
      id="notifications-section"
      className="scroll-mt-6 rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm"
    >
      <div className="mb-3 flex items-center gap-3">
        <Bell
          size={25}
          className="fill-[#064B35] text-[#064B35]"
        />

        <div>
          <h3 className="font-bold text-[#142B25]">
            Notification Preferences
          </h3>
          <p className="text-xs text-gray-500">
            Choose what notifications you want to receive.
          </p>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {preferences.map((item) => {
          const Icon = item.icon;
          const enabled = settings.notifications[item.key];

          return (
            <div
              key={item.key}
              className="flex items-center gap-3 py-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#064B35]">
                <Icon size={25} fill="currentColor" />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-bold text-gray-800">
                  {item.title}
                </h4>
                <p className="text-xs leading-5 text-gray-500">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                aria-label={`${item.title} notifications`}
                onClick={() => updateNotification(item.key)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                  enabled ? "bg-[#064B35]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                    enabled ? "left-[25px]" : "left-1"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default NotificationPreferences;
