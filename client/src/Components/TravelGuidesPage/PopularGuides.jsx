
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  Heart,
  Clock,
  CalendarDays,
  Flame,
} from "lucide-react";

import {
  popularGuides,
  travelGuidesContent,
} from "../../data/TravelGuides";

import Pagination from "../Pagination";

const ITEMS_PER_PAGE = 3;
const INITIAL_VISIBLE = 3;

function GuideCard({ guide, isFavorite, onToggleFavorite }) {
  const LocationIcon = guide.icon;

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-40 overflow-hidden">
        <img
          src={guide.image}
          alt={guide.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-emerald-800/95 px-3 py-1.5 text-xs font-semibold text-white">
          <LocationIcon size={14} />
          {guide.location}
        </span>

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 rounded-full bg-black/30 p-2 text-white backdrop-blur-sm transition hover:bg-white hover:text-rose-600"
        >
          <Heart size={19} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-base font-bold text-emerald-950">
          {guide.title}
        </h3>

        <p className="mt-1 text-xs text-gray-600">
          {guide.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-gray-600">
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-emerald-800" />
            {guide.readTime}
          </span>

          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} className="text-emerald-800" />
            {guide.date}
          </span>
        </div>

        <div className="mt-3 flex justify-end">
          <Link
            to={guide.link}
            aria-label={`Read ${guide.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900 text-white transition hover:bg-emerald-700"
          >
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function PopularGuides({ selectedCategory = "all" }) {
  const content = travelGuidesContent.popular;

  const [favorites, setFavorites] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const sectionRef = useRef(null);

  const filteredGuides =
    selectedCategory === "all"
      ? popularGuides
      : popularGuides.filter((guide) =>
          guide.categories?.includes(selectedCategory)
        );

  const totalPages = Math.ceil(filteredGuides.length / ITEMS_PER_PAGE);

  const visibleGuides = showAll
    ? filteredGuides.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
      )
    : filteredGuides.slice(0, INITIAL_VISIBLE);

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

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
          <Flame
            size={30}
            className="fill-emerald-900 text-emerald-900"
          />

          <div>
            <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
              {selectedCategory === "all"
                ? content.title
                : `${selectedCategory
                    .split("-")
                    .map(
                      (word) =>
                        word.charAt(0).toUpperCase() + word.slice(1)
                    )
                    .join(" ")} Guides`}
            </h2>

            <p className="text-sm text-gray-600">
              {selectedCategory === "all"
                ? content.subtitle
                : `Showing guides in this category (${filteredGuides.length})`}
            </p>
          </div>
        </div>

        {filteredGuides.length > INITIAL_VISIBLE && (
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
        )}
      </div>

      {visibleGuides.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGuides.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              isFavorite={favorites.includes(guide.id)}
              onToggleFavorite={() => toggleFavorite(guide.id)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-emerald-200 bg-white px-5 py-12 text-center">
          <h3 className="text-lg font-semibold text-emerald-950">
            No guides available yet
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            We are working on adding guides to this category.
          </p>
        </div>
      )}

      {showAll && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  );
}
