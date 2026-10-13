
import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Star, ArrowRight } from "lucide-react";
import {
  destinationsContent,
  featuredDestinations,
} from "../../data/Destinations";

export default function FeaturedDestination() {
  const [activeIndex, setActiveIndex] = useState(0);
  const destination = featuredDestinations[activeIndex];
  const { featured } = destinationsContent;

  return (
    <section className="mx-auto max-w-7xl px-5 pt-5 lg:px-8">
      <div className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white/70 shadow-sm md:grid-cols-2">
        <img
          key={destination.image}
          src={destination.image}
          alt={destination.name}
          className="h-52 w-full object-cover sm:h-64 md:h-full md:min-h-[205px]"
        />

        <div className="relative flex flex-col justify-center p-6 sm:p-8">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            <Star size={14} fill="currentColor" />
            {featured.label}
          </p>

          <h2 className="mt-2 font-serif text-3xl font-bold text-emerald-950">
            {destination.name}
          </h2>

          <p className="mt-2 flex items-center gap-2 text-sm text-emerald-900">
            <MapPin size={16} />
            {destination.region}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-6 text-gray-600">
            {destination.description}
          </p>

          <Link
            to={`/destinations/${destination.id}`}
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
          >
            {featured.buttonText}
            <ArrowRight size={16} />
          </Link>

          <div
            className="mt-5 flex items-center gap-2 md:absolute md:bottom-5 md:right-6 md:mt-0"
            aria-label="Featured destinations"
          >
            {featuredDestinations.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-2.5 bg-emerald-800"
                    : "w-2.5 bg-gray-300 hover:bg-emerald-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
