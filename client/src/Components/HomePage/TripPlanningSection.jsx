
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { homeContent } from "../../data/Home";

export default function TripPlanningSection() {
  const { planning } = homeContent;

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
          alt={planning.imageAlt}
          loading="lazy"
          className="h-72 w-full object-cover sm:h-96"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

        <p className="absolute bottom-6 right-6 max-w-52 text-right font-serif text-2xl italic text-white drop-shadow-lg">
          Your Journey,
          <br />
          Your Way
        </p>
      </div>

      <div>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
          <span className="h-0.5 w-5 bg-emerald-700" />
          {planning.eyebrow}
        </p>

        <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-950 sm:text-4xl">
          {planning.title}
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600">
          {planning.description}
        </p>

        <ul className="mt-5 space-y-3">
          {planning.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-3 text-sm text-gray-600"
            >
              <CheckCircle2
                size={19}
                className="shrink-0 text-emerald-700"
              />
              {benefit}
            </li>
          ))}
        </ul>

        <Link
          to="/trip-planner"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
        >
          {planning.buttonText}
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
