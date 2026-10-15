
import { Sparkles } from "lucide-react";

export default function DestinationActivities({ activities }) {
  return (
    <aside className="rounded-xl bg-[#edf4ed] p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
        — Things to Do
      </p>

      <h2 className="mt-2 font-serif text-xl font-bold text-emerald-950">
        Top Activities
      </h2>

      <div className="mt-4 space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon || Sparkles;

          return (
            <div key={activity.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-800/10 text-emerald-800">
                <Icon size={20} />
              </span>

              <div>
                <h3 className="text-xs font-semibold text-emerald-950">
                  {activity.title}
                </h3>
                <p className="mt-1 text-[11px] leading-4 text-gray-500">
                  {activity.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
