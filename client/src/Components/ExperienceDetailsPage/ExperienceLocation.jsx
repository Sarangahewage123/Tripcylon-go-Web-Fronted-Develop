import { MapPin, Bus, Clock3, Trees, ExternalLink } from "lucide-react";

export default function ExperienceLocation({ experience }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${experience.latitude},${experience.longitude}`;

  const details = [
    {
      icon: MapPin,
      title: "Location",
      description: experience.travel.location,
    },
    {
      icon: Bus,
      title: "How to Get There",
      description: experience.travel.transport,
    },
    {
      icon: Clock3,
      title: "Best Time to Visit",
      description: experience.travel.bestTime,
    },
    {
      icon: Trees,
      title: "Travel Tips",
      description: experience.travel.tips,
    },
  ];

  return (
    <section className="grid items-center gap-6 lg:grid-cols-[1fr_1.5fr]">
      <div className="relative overflow-hidden rounded-xl bg-[#e7eee4]">
        <iframe
          title={`Map showing ${experience.title}`}
          src={`https://maps.google.com/maps?q=${experience.latitude},${experience.longitude}&z=11&output=embed`}
          className="h-64 w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <a
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-lg bg-[#064333] px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
        >
          <MapPin size={14} />
          View on Google Maps
          <ExternalLink size={12} />
        </a>
      </div>

      <div>
        <h2 className="mb-5 text-xl font-bold text-[#064333]">
          Location & Travel Tips
        </h2>

        <div className="space-y-4">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex gap-3">
                <Icon size={20} className="mt-0.5 shrink-0 text-[#07523e]" />

                <div>
                  <h3 className="text-sm font-bold text-[#064333]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}