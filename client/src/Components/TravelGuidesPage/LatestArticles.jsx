
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  latestArticles,
  travelGuidesContent,
} from "../../data/TravelGuides";

export default function LatestArticles() {
  const content = travelGuidesContent.articles;
  const SectionIcon = content.icon;

  return (
    <section className="py-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SectionIcon
            size={29}
            className="fill-emerald-900 text-emerald-900"
          />

          <div>
            <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
              {content.title}
            </h2>
            <p className="text-sm text-gray-600">{content.subtitle}</p>
          </div>
        </div>

        <Link
          to="/travel-guides/articles"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-800 px-4 py-2.5 text-xs font-semibold text-emerald-950 transition hover:bg-emerald-900 hover:text-white"
        >
          {content.button}
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {latestArticles.map((article) => {
          const DateIcon = article.icon;

          return (
            <article
              key={article.id}
              className="flex items-center gap-3 rounded-xl border border-[#eae7dc] bg-[#fffdf7] p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                className="h-20 w-24 shrink-0 rounded-lg object-cover sm:w-28"
              />

              <div className="min-w-0 flex-1">
                <Link to={article.link}>
                  <h3 className="line-clamp-2 text-sm font-bold text-emerald-950 hover:text-emerald-700">
                    {article.title}
                  </h3>
                </Link>

                <p className="mt-1 line-clamp-1 text-xs text-gray-600">
                  {article.description}
                </p>

                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-gray-600">
                  <DateIcon size={13} className="text-emerald-800" />
                  {article.date}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
