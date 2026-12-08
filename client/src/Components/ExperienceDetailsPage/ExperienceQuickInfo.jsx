import {
  Clock3,
  CalendarDays,
  MapPin,
  CircleDollarSign,
  Waves,
} from "lucide-react";

export default function ExperienceQuickInfo({ experience }) {
  const items = [
    {
      icon: Clock3,
      label: "Duration",
      value: experience.duration,
    },
    {
      icon: CalendarDays,
      label: "Best Time",
      value: experience.bestTime,
    },
    {
      icon: MapPin,
      label: "Location",
      value: experience.shortLocation,
    },
    {
      icon: CircleDollarSign,
      label: "Estimated Price",
      value: `From $${experience.price} (est.)`,
    },
    {
      icon: Waves,
      label: "Activity Type",
      value: experience.activityType,
    },
  ];

  return (
    <section className="mx-auto mt-7 grid max-w-7xl grid-cols-2 gap-4 rounded-2xl bg-[#f0eee2] p-5 md:grid-cols-5">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="flex items-center gap-3 border-slate-300 md:border-r md:px-3 last:border-0"
          >
            <Icon className="shrink-0 text-[#084638]" size={24} />

            <div>
              <h3 className="text-xs font-bold text-[#064333]">
                {item.label}
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}