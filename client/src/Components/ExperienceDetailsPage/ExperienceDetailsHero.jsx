import { Heart, MapPin, Star, CalendarPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function ExperienceDetailsHero({
  experience,
  isFavorite,
  onToggleFavorite,
  onAddToTrip,
}) {
  const CategoryIcon = experience.categoryIcon;

  return (
    <section
      className="relative flex min-h-[360px] items-center bg-cover bg-center text-white md:min-h-[400px]"
      style={{
        backgroundImage: `url("${experience.heroImage}")`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#052f34]/95 via-[#052f34]/60 to-transparent" />

      <button
        onClick={onToggleFavorite}
        aria-label="Toggle favorite"
        className="absolute right-6 top-6 z-10 rounded-full bg-black/20 p-2 text-white transition hover:bg-black/40"
      >
        <Heart
          size={22}
          fill={isFavorite ? "currentColor" : "none"}
        />
      </button>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 md:px-8">
        <div className="mb-6 flex items-center gap-2 text-sm text-white/85">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/experiences">Experiences</Link>
          <span>›</span>
          <span className="truncate">{experience.title}</span>
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-800/90 px-4 py-2 text-xs font-semibold">
          {CategoryIcon && <CategoryIcon size={15} />}
          {experience.category}
        </div>

        <h1 className="max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
          {experience.title}
        </h1>

        <div className="mt-4 flex items-center gap-2 text-sm">
          <MapPin size={17} />
          {experience.location}
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm">
          <span className="flex text-amber-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span>{experience.rating}</span>
          <span>({experience.reviewCount} reviews)</span>
        </div>

        <p className="mt-4 max-w-xl text-sm leading-6 text-white/90">
          {experience.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <button
            onClick={onAddToTrip}
            className="inline-flex items-center gap-2 rounded-xl bg-[#f2bd5c] px-6 py-3 text-sm font-semibold text-[#073d32] transition hover:bg-amber-400"
          >
            <CalendarPlus size={17} />
            Add To My Trip
          </button>

          <button
            onClick={onToggleFavorite}
            className="inline-flex items-center gap-2 rounded-xl border border-white px-6 py-3 text-sm font-semibold transition hover:bg-white hover:text-[#073d32]"
          >
            <Heart
              size={17}
              fill={isFavorite ? "currentColor" : "none"}
            />
            {isFavorite ? "Saved to Favorites" : "Save to Favorites"}
          </button>
        </div>
      </div>
    </section>
  );
}