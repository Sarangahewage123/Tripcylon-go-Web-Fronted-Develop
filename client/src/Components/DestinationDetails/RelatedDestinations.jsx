
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { detailPageContent } from "../../data/DestinationsDetailes";

export default function RelatedDestinations({ destinations }) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            — Nearby Destinations
          </p>

          <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
            You May Also Like
          </h2>
        </div>

        <Link
          to="/destinations"
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 hover:text-emerald-600"
        >
          {detailPageContent.labels.viewAll}
          <ArrowRight size={14} />
        </Link>
      </div>

      {destinations.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <Link
              key={destination.id}
              to={`/destinations/${destination.id}`}
              className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <img
                src={destination.heroImage}
                alt={destination.name}
                loading="lazy"
                className="h-24 w-full object-cover transition group-hover:scale-[1.02]"
              />

              <div className="flex items-center justify-between gap-2 p-3">
                <div>
                  <h3 className="text-xs font-bold text-emerald-950">
                    <MapPin size={13} className="mr-1 inline text-emerald-800" />
                    {destination.name}
                  </h3>

                  <p className="mt-1 text-[10px] text-gray-500">
                    {destination.province}
                  </p>
                </div>

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 transition group-hover:bg-emerald-800 group-hover:text-white">
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-white p-5 text-sm text-gray-500">
          More destinations will be added soon.
        </p>
      )}
    </section>
  );
}
