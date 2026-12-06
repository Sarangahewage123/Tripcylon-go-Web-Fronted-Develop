
import { useMemo, useState } from "react";
import { experiencesContent } from "../../data/Experiences";
import ExperienceFilters from "./ExperienceFilters";
import ExperienceCard from "./ExperienceCard";
import Pagination from "../Pagination";

const ITEMS_PER_PAGE = 6;

const initialFilters = {
  search: "",
  category: "all",
  location: "all",
  duration: "all",
  sort: "popular",
};

export default function PopularExperiences({
  selectedCategory = "all",
}) {
  const [filters, setFilters] = useState({
    ...initialFilters,
    category: selectedCategory,
  });

  const [currentPage, setCurrentPage] = useState(1);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("tripcylon-experience-favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  // Update a filter and return to the first page.
  function updateFilter(key, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [key]: value,
    }));

    setCurrentPage(1);
  }

  // Clear all filters.
  function clearFilters() {
    setFilters({ ...initialFilters });
    setCurrentPage(1);
  }

  // Add or remove an experience from favorites.
  function toggleFavorite(id) {
    setFavorites((currentFavorites) => {
      const updatedFavorites = currentFavorites.includes(id)
        ? currentFavorites.filter(
            (favoriteId) => favoriteId !== id
          )
        : [...currentFavorites, id];

      try {
        localStorage.setItem(
          "tripcylon-experience-favorites",
          JSON.stringify(updatedFavorites)
        );
      } catch {

        // Continue even if localStorage is unavailable.
      }

      return updatedFavorites;
    });
  }

  // Filter and sort experiences.
  const visibleExperiences = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    const results = experiencesContent.experiences.filter(
      (experience) => {
        const searchableText = [
          experience.title,
          experience.location,
          experience.region,
          experience.categoryLabel,
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch =
          !search || searchableText.includes(search);

        const matchesCategory =
          filters.category === "all" ||
          experience.category === filters.category;

        const normalizedLocation = experience.location
          .toLowerCase()
          .replace(/\s+/g, "-");

        const matchesLocation =
          filters.location === "all" ||
          normalizedLocation.includes(filters.location) ||
          experience.id.includes(filters.location);

        const matchesDuration =
          filters.duration === "all" ||
          experience.durationGroup === filters.duration;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesLocation &&
          matchesDuration
        );
      }
    );

    switch (filters.sort) {
      case "price-low":
        return results.sort((a, b) => a.price - b.price);

      case "price-high":
        return results.sort((a, b) => b.price - a.price);

      case "name":
        return results.sort((a, b) =>
          a.title.localeCompare(b.title)
        );

      default:
        return results.sort(
          (a, b) => b.popularity - a.popularity
        );
    }
  }, [filters]);

  // Calculate pagination.
  const totalPages = Math.ceil(
    visibleExperiences.length / ITEMS_PER_PAGE
  );

  // Keep the current page within the valid page range.
  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(1, totalPages)
  );

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;

  const paginatedExperiences = visibleExperiences.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <section
      id="popular-experiences"
      className="py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Discover Sri Lanka
          </p>

          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Popular Experiences
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Discover unforgettable adventures, cultural activities,
            and unique experiences across Sri Lanka.
          </p>
        </div>

        {/* Filters */}
        <ExperienceFilters
          filters={filters}
          onChange={updateFilter}
          onClear={clearFilters}
        />

        {/* Results Information */}
        <div className="mb-6 mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            Showing{" "}
            {visibleExperiences.length === 0
              ? 0
              : startIndex + 1}
            {"–"}
            {Math.min(
              startIndex + ITEMS_PER_PAGE,
              visibleExperiences.length
            )}{" "}
            of {visibleExperiences.length} experiences
          </p>

          {visibleExperiences.length > 0 && (
            <p className="text-sm text-slate-500">
              Page {safeCurrentPage} of {Math.max(1, totalPages)}
            </p>
          )}
        </div>

        {/* Experience Cards */}
        {paginatedExperiences.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorite={favorites.includes(experience.id)}
                onToggleFavorite={() =>
                  toggleFavorite(experience.id)
                }
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
            <h3 className="text-xl font-semibold text-slate-800">
              No experiences found
            </h3>

            <p className="mt-2 text-slate-500">
              Try changing your search or filter options.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 font-medium text-white transition hover:bg-emerald-700"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10">
            <Pagination
              currentPage={safeCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}

      </div>
    </section>
  );
}
