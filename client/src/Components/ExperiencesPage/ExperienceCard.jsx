
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Clock, Wallet, Heart } from "lucide-react";
import { experiencesContent } from "../../data/Experiences";

export default function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}) {
  const Icon = experience.icon;

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-32 overflow-hidden sm:h-28 lg:h-28">
        <img
          src={experience.image}
          alt={experience.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-900/90 px-2.5 py-1 text-[10px] font-semibold text-white">
          <Icon size={12} />
          {experience.categoryLabel}
        </span>

        <button
          type="button"
          onClick={() => onToggleFavorite(experience.id)}
          aria-label={
            isFavorite
              ? `Remove ${experience.title} from favorites`
              : `Add ${experience.title} to favorites`
          }
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 rounded-full bg-black/25 p-1.5 text-white backdrop-blur-sm transition hover:bg-white hover:text-rose-600"
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="p-3">
        <h3 className="line-clamp-2 min-h-10 text-sm font-bold text-emerald-950">
          {experience.title}
        </h3>

        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-gray-500">
          <MapPin size={13} className="shrink-0 text-emerald-800" />
          <span>{experience.location}, {experience.region}</span>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} className="text-emerald-800" />
            {experience.duration}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Wallet size={13} className="text-emerald-800" />
            {experiencesContent.labels.estimatedPrice}{" "}
            {experiencesContent.labels.currency}{experience.price}{" "}
            {experiencesContent.labels.perPerson}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <Link
            to={`/experiences/${experience.id}`}
            className="inline-flex items-center gap-2 text-[11px] font-semibold text-emerald-950 hover:text-emerald-700"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-emerald-900/50">
              <Icon size={15} />
            </span>
            {experiencesContent.labels.viewExperience}
          </Link>

          <Link
            to={`/experiences/${experience.id}`}
            aria-label={`View ${experience.title}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-950 text-white transition hover:bg-emerald-700"
          >
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
