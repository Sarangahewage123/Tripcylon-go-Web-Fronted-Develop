
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import {
  latestArticles,
  travelGuidesContent,
} from "../../data/TravelGuides";

import Pagination from "../Pagination";

const ITEMS_PER_PAGE = 2;
const INITIAL_VISIBLE = 2;

export default function LatestArticles() {
  const content = travelGuidesContent.articles;
  const SectionIcon = content.icon;

  const [showAll, setShowAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const sectionRef = useRef(null);

  const totalPages = Math.ceil(latestArticles.length / ITEMS_PER_PAGE);

  const visibleArticles = showAll
    ? latestArticles.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
      )
    : latestArticles.slice(0, INITIAL_VISIBLE);

  const handleToggle = () => {
    setShowAll((previous) => !previous);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    sectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section ref={sectionRef} className="py-6 scroll-mt-24">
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
            <p className="text-sm text-gray-600">
              {content.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-800 px-4 py-2.5 text-xs font-semibold text-emerald-950 transition hover:bg-emerald-900 hover:text-white"
        >
          {showAll ? "Show Less" : content.button}
          <ArrowRight
            size={15}
            className={showAll ? "rotate-180" : ""}
          />
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {visibleArticles.map((article) => {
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

      {showAll && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  );
}
