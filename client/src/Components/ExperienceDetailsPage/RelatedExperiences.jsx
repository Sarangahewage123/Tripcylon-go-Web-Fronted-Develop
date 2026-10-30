import { Link } from "react-router-dom";
import { Clock3, MapPin, Heart, ArrowRight } from "lucide-react";

export default function RelatedExperiences({
  experiences,
  favorites,
  onToggleFavorite,
}) {
  if (!experiences.length) return null;

  return (
    <section className="mt-12">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-[#064333]">
          Related Experiences
        </h2>

        <p className="mt-1 text-sm text-slate-600">
          Explore more amazing experiences in Sri Lanka.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {experiences.map((experience) => {
          const CategoryIcon = experience.categoryIcon;
          const isFavorite = favorites.includes(experience.id);

          return (
            <article
              key={experience.id}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={experience.heroImage}
                  alt={experience.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[#064333]/90 px-3 py-1.5 text-[10px] font-semibold text-white">
                  {CategoryIcon && <CategoryIcon size={12} />}
                  {experience.category}
                </span>

                <button
                  onClick={() => onToggleFavorite(experience.id)}
                  aria-label="Toggle favorite"
                  className="absolute right-3 top-3 rounded-full bg-black/30 p-2 text-white hover:bg-black/60"
                >
                  <Heart
                    size={16}
                    fill={isFavorite ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <div className="p-3">
                <h3 className="line-clamp-1 text-sm font-semibold text-[#064333]">
                  {experience.title}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <MapPin size={14} className="text-[#07523e]" />
                  {experience.shortLocation}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock3 size={13} />
                    {experience.duration}
                  </span>

                  <span>From ${experience.price} (est.)</span>
                </div>

                <Link
                  to={`/experiences/${experience.id}`}
                  className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#07523e] hover:text-emerald-700"
                >
                  <ArrowRight size={15} />
                  View Experience
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}