
import { MapPin } from "lucide-react";
import {
  destinationRegions,
  destinationsContent,
} from "../../data/Destinations";

export default function RegionsSection({ onSelectRegion, selectedRegion }) {
  const { regions } = destinationsContent;

  return (
    <section className="mx-auto max-w-7xl px-5 pb-10 lg:px-8">
      <div className="mb-5">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
          <span className="h-0.5 w-4 bg-emerald-700" />
          {regions.eyebrow}
        </p>

        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-serif text-2xl font-bold text-emerald-950 sm:text-3xl">
            {regions.title}
          </h2>

          <p className="text-xs text-gray-500">{regions.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {destinationRegions.map((region) => {
          const active = selectedRegion === region.name;

          return (
            <button
              key={region.name}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectRegion(active ? "" : region.name)}
              className={`group overflow-hidden rounded-xl border bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                active
                  ? "border-emerald-700 ring-2 ring-emerald-700/20"
                  : "border-gray-100"
              }`}
            >
              <img
                src={region.image}
                alt={region.name}
                loading="lazy"
                className="h-24 w-full object-cover sm:h-20"
              />

              <div className="flex min-h-[58px] items-center gap-2 p-3">
                <MapPin
                  size={18}
                  className="shrink-0 text-emerald-800"
                />
                <span className="text-xs font-semibold leading-4 text-emerald-950">
                  {region.name}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
