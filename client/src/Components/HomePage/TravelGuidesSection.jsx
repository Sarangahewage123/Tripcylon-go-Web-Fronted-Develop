
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { homeContent, travelGuideData } from "../../data/Home";

export default function TravelGuidesSection() {
  const { guides } = homeContent;

  return (
    <section className="bg-[#fffdf8] py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            <span className="h-0.5 w-5 bg-emerald-700" />
            {guides.eyebrow}
          </p>

          <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-950 sm:text-4xl">
            {guides.title}
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            {guides.description}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {travelGuideData.map((guide) => (
            <article
              key={guide.id}
              className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Link to={`/travel-guides/${guide.id}`}>
                <img
                  src={guide.image}
                  alt={guide.title}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
              </Link>

              <div className="p-5">
                <span className="inline-flex rounded-full bg-emerald-700 px-3 py-1 text-[10px] font-bold tracking-wide text-white">
                  {guide.category}
                </span>

                <h3 className="mt-3 font-serif text-xl font-bold text-emerald-950">
                  {guide.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {guide.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock size={14} />
                    {guide.readTime}
                  </span>

                  <Link
                    to={`/travel-guides/${guide.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-600"
                  >
                    {guides.buttonText}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
