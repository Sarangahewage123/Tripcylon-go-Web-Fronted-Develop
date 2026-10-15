
import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Heart, ArrowRight } from "lucide-react";
import { destinationsContent } from "../../data/Destinations";

function slugify(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function DestinationCard({
  destination,
  isFavorite,
  onToggleFavorite,
  animationIndex = 0,
}) {
  const [imageError, setImageError] = useState(false);

  const destinationUrl = `/destinations/${slugify(
    destination.name
  )}`;

  return (
    <article
      style={{
        "--card-index": animationIndex,
      }}
      className="
        destination-card-enter
        group min-w-0 overflow-hidden rounded-xl
        border border-gray-100 bg-white shadow-sm
        transition-shadow duration-300
        hover:-translate-y-1 hover:shadow-lg
        motion-reduce:animate-none
      "
    >
      <div className="relative overflow-hidden">
        <Link to={destinationUrl}>
          <img
            src={
              imageError
                ? "https://placehold.co/800x500/e5eee8/174d3b?text=Explore+Sri+Lanka"
                : destination.image
            }
            alt={destination.name}
            loading="lazy"
            onError={() => setImageError(true)}
            className="
              h-36 w-full object-cover
              transition-transform duration-500
              group-hover:scale-105
              sm:h-32 lg:h-36
              motion-reduce:transform-none
            "
          />
        </Link>

        <span className="absolute left-3 top-3 rounded-full bg-emerald-800/85 px-3 py-1 text-[10px] font-semibold text-white">
          {destination.category}
        </span>

        <button
          type="button"
          aria-label={
            isFavorite
              ? `Remove ${destination.name} from favorites`
              : `Add ${destination.name} to favorites`
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(destination.id)}
          className={`absolute right-3 top-3 rounded-full bg-black/20 p-1.5 text-white backdrop-blur-sm transition hover:bg-white hover:text-rose-600 ${
            isFavorite ? "text-rose-500" : ""
          }`}
        >
          <Heart
            size={20}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="p-4">
        <p className="flex items-center gap-1.5 text-[11px] text-gray-500">
          <MapPin
            size={14}
            className="shrink-0 text-emerald-800"
          />
          {destination.region}
        </p>

        <h3 className="mt-2 line-clamp-2 font-serif text-base font-bold text-emerald-950">
          {destination.name}
        </h3>

        <p className="mt-2 min-h-10 text-xs leading-5 text-gray-600">
          {destination.description}
        </p>

        <Link
          to={destinationUrl}
          className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-600"
        >
          {destinationsContent.grid.detailsButton}
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
