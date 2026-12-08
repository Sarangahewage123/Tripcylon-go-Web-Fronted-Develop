
import { ArrowRight, MapPin } from "lucide-react";

export default function DestinationTravelInfo({ travel, destination }) {
  return (
    <section>
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
        — Location & How to Get There
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-[#edf4ed]">
          {travel.mapImage ? (
            <img
              src={travel.mapImage}
              alt={`Map of ${destination.name}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="px-6 text-center">
              <MapPin size={34} className="mx-auto text-emerald-800" />
              <p className="mt-2 font-serif text-xl font-bold text-emerald-950">
                {destination.name}
              </p>
              <p className="mt-1 text-sm text-gray-600">
                {destination.province}, Sri Lanka
              </p>
            </div>
          )}

          <a
            href={travel.mapLink}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${destination.name} on Google Maps`}
            className="absolute right-3 top-3 rounded-lg bg-white p-2 text-emerald-900 shadow-sm hover:bg-emerald-50"
          >
            <MapPin size={18} />
          </a>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="space-y-3">
            {travel.routes.map((route) => {
              const Icon = route.icon;

              return (
                <div
                  key={route.title}
                  className="flex items-start gap-3 border-b border-gray-100 pb-3 last:border-0"
                >
                  <Icon size={20} className="mt-0.5 shrink-0 text-emerald-800" />
                  <div>
                    <h3 className="text-xs font-semibold text-emerald-950">
                      {route.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {route.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <a
            href={travel.mapLink}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-4 py-3 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            View on Google Maps <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
