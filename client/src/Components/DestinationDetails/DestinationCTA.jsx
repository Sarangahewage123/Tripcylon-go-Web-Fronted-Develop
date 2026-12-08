
import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";

export default function DestinationCTA({
  destination,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <section className="relative overflow-hidden rounded-xl bg-[#073e32] text-white">
      <div className="grid sm:grid-cols-[1fr_1.4fr]">
        <img
          src={destination.cta.image || destination.heroImage}
          alt={destination.name}
          loading="lazy"
          className="h-40 w-full object-cover sm:h-full sm:min-h-32"
        />

        <div className="flex flex-col justify-center gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-emerald-200">
              — {destination.cta.title}
            </p>

            <h2 className="mt-2 font-serif text-xl font-bold sm:text-2xl">
              Make {destination.name} part of your journey
            </h2>

            <p className="mt-2 text-xs leading-5 text-emerald-50">
              {destination.cta.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <Link
              to={`/trip-planner?destination=${encodeURIComponent(destination.id)}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-xs font-semibold text-white transition hover:bg-emerald-500"
            >
              Add to My Trip <ArrowRight size={15} />
            </Link>

            <button
              type="button"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/50 px-4 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <Heart size={15} fill={isFavorite ? "currentColor" : "none"} />
              {isFavorite ? "Saved" : "Save to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
