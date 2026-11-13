
import { Link } from "react-router-dom";

export default function ExperienceCard({ experience }) {
  if (!experience) return null;

  const Icon = experience.icon;

  return (
    <Link
      to={`/activities?category=${encodeURIComponent(experience.id)}`}
      aria-label={`Explore ${experience.title} experiences`}
      className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="overflow-hidden">
        <img
          src={experience.image}
          alt={experience.title}
          loading="lazy"
          className="h-32 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="relative flex flex-col items-center px-3 pb-5 pt-1 text-center">
        <span className="-mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-emerald-800">
          {Icon && <Icon size={23} />}
        </span>

        <h3 className="mt-2 text-sm font-semibold text-emerald-950">
          {experience.title}
        </h3>
      </div>
    </Link>
  );
}
