
import { Link } from "react-router-dom";
import {
  Zap,
  ArrowRight,
  Eye,
  Heart,
  CalendarDays,
} from "lucide-react";
import { recentActivities } from "../../data/Dashboard";

const activityIcons = {
  Eye,
  Heart,
  CalendarDays,
};

function RecentActivities() {
  return (
    <section className="rounded-2xl border border-[#eae8e1] bg-white p-4 shadow-sm sm:p-5">

      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#101D19] sm:text-xl">
          <Zap size={23} className="fill-[#06442F] text-[#06442F]" />
          Recent Activities
        </h2>

        <Link
          to="/notifications"
          className="flex items-center gap-1 text-sm font-bold text-[#06442F] hover:underline"
        >
          View All <ArrowRight size={17} />
        </Link>
      </div>

      <div className="divide-y divide-gray-100">
        {recentActivities.map((activity) => {
          const Icon = activityIcons[activity.icon];

          return (
            <div
              key={activity.id}
              className="flex items-center gap-3 py-3"
            >
              <div className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-[#176A40] sm:block" />

              <img
                src={activity.image}
                alt=""
                className="h-12 w-[72px] shrink-0 rounded-lg object-cover"
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug text-gray-900">
                  {activity.title}
                </p>

                <p className="mt-0.5 text-xs text-gray-500">
                  {activity.time}
                </p>
              </div>

              {Icon && (
                <Icon
                  size={19}
                  className="shrink-0 text-gray-500"
                />
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
}

export default RecentActivities;
