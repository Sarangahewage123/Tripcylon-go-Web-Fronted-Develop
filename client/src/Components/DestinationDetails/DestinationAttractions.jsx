
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function DestinationAttractions({ attractions }) {
  const [showAll, setShowAll] = useState(false);
  const visibleAttractions = showAll
    ? attractions
    : attractions.slice(0, 2);

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            — Top Attractions
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
            Must-See Places
          </h2>
        </div>

        {attractions.length > 2 && (
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 text-xs font-medium text-emerald-800 hover:text-emerald-600"
          >
            {showAll ? "Show less" : "View all attractions"}
            <ArrowRight size={15} />
          </button>
        )}
      </div>

      {attractions.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {visibleAttractions.map((attraction) => (
            <article
              key={attraction.id}
              className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
            >
              <img
                src={attraction.image}
                alt={attraction.name}
                loading="lazy"
                className="h-36 w-full object-cover sm:h-32"
              />

              <div className="p-4">
                <span className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                  {attraction.category}
                </span>

                <h3 className="mt-1 font-serif text-lg font-bold text-emerald-950">
                  {attraction.name}
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-600">
                  {attraction.description}
                </p>

                <a
                  href={attraction.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-emerald-800 hover:text-emerald-600"
                >
                  View Attraction <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-white p-5 text-sm text-gray-500">
          Attraction details will be available soon.
        </p>
      )}
    </section>
  );
}
