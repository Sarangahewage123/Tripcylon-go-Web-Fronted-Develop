
import { BarChart3, Clock3, Circle } from "lucide-react";

function NotificationSummary({ unreadCount, totalCount, recentActivity }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E5E8DF] bg-gradient-to-br from-[#F0F5E9] to-[#F9F8EF] shadow-sm">
      <div className="p-5">
        <h3 className="flex items-center gap-3 font-bold text-[#152C25]">
          <BarChart3 size={23} className="fill-[#064B35] text-[#064B35]" />
          Notification Summary
        </h3>

        <div className="mt-5 grid grid-cols-2 divide-x divide-[#C8CFC1]">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-[#102D24]">
              {unreadCount}
            </p>
            <p className="mt-1 text-sm text-gray-600">Unread</p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-extrabold text-[#102D24]">
              {totalCount}
            </p>
            <p className="mt-1 text-sm text-gray-600">Total</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E1E5D9] p-5">
        <h3 className="mb-4 flex items-center gap-3 font-bold text-[#152C25]">
          <Clock3 size={23} className="text-[#064B35]" />
          Recent Activity
        </h3>

        <div className="relative ml-2 space-y-4 border-l-2 border-[#D0D9CE] pl-5">
          {recentActivity.map((activity, index) => (
            <div key={activity.id} className="relative">
              <span
                className={`absolute -left-[27px] top-1 rounded-full border-2 border-[#064B35] bg-[#F0F5E9] p-[3px] ${
                  index === 0 ? "text-[#16834D]" : "text-gray-500"
                }`}
              >
                <Circle
                  size={8}
                  fill={index === 0 ? "currentColor" : "none"}
                />
              </span>

              <p
                className={`text-sm font-semibold ${
                  index === 0 ? "text-blue-700" : "text-gray-700"
                }`}
              >
                {activity.title}
              </p>

              <p className="mt-0.5 text-xs text-gray-500">
                {activity.time}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NotificationSummary;
