
import { Link } from "react-router-dom";
import {
  Heart,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";

export default function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          loading="lazy"
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
        >
          <Heart
            size={19}
            className={
              isFavorite
                ? "fill-red-500 text-red-500"
                : "text-gray-600"
            }
          />
        </button>

        <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-800">
          {experience.categoryLabel}
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900">
          {experience.title}
        </h3>

        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <MapPin size={15} />
            {experience.location}
          </span>

          <span className="flex items-center gap-1">
            <Clock size={15} />
            {experience.duration}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
          {experience.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <span className="text-xs text-slate-500">
              From
            </span>

            <p className="text-xl font-bold text-emerald-800">
              ${experience.price}
              <span className="text-xs font-normal text-slate-500">
                {" "}/ person
              </span>
            </p>
          </div>

          <Link
            to={`/experiences/${experience.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            View Details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
