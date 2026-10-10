
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { homeContent } from "../../data/Home";

export default function DestinationCard({ destination }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-emerald-950/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        to={`/destinations/${destination.id}`}
        aria-label={`Explore ${destination.name}`}
      >
        <div className="overflow-hidden">
          <img
            src={destination.image}
            alt={destination.alt}
            loading="lazy"
            className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44"
          />
        </div>
      </Link>

      <div className="p-4">
        <h3 className="font-serif text-lg font-bold text-emerald-950">
          {destination.name}
        </h3>

        <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
          <MapPin size={14} />
          {destination.location}
        </p>

        <Link
          to={`/destinations/${destination.id}`}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-600"
        >
          {homeContent.destinations.buttonText}
          <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
