
import { useMemo, useState } from "react";
import { experiencesContent } from "../../data/Experiences";
import ExperienceFilters from "./ExperienceFilters";
import ExperienceCard from "./ExperienceCard";

const initialFilters = {
  search: "",
  category: "all",
  location: "all",
  duration: "all",
  sort: "popular",
};

export default function PopularExperiences({ selectedCategory = "all" }) {
  const [filters, setFilters] = useState({
    ...initialFilters,
    category: selectedCategory,
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("tripcylon-experience-favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function clearFilters() {
    setFilters(initialFilters);
  }

  function toggleFavorite(id) {
    setFavorites((current) => {
      const updated = current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id];

      try {
        localStorage.setItem(
          "tripcylon-experience-favorites",
          JSON.stringify(updated)
        );
      } catch {
        // Favorites still work for this session if storage is unavailable.
      }

      return updated;
    });
  }

  const visibleExperiences = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    const results = experiencesContent.experiences.filter((experience) => {
      const matchesSearch =
        !search ||
        `${experience.title} ${experience.location} ${experience.region} ${experience.categoryLabel}`
          .toLowerCase()
          .includes(search);

      const matchesCategory =
        filters.category === "all" ||
        experience.category === filters.category;

      const normalizedLocation = experience.location.toLowerCase().replace(/\s+/g, "-");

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
    });

    switch (filters.sort) {
      case "price-low":
        return results.sort((a, b) => a.price - b.price);
      case "price-high":
        return results.sort((a, b) => b.price - a.price);
      case "name":
        return results.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return results.sort((a, b) => a.popularity - b.popularity);
    }
  }, [filters]);

  return (
    <section
      id="popular-experiences"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-7 lg:px-8 lg:py-9"
    >
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-emerald-950 sm:text-3xl">
          {experiencesContent.popularSection.title}
        </h2>

        <p className="mt-1 text-sm text-emerald-950/80">
          {experiencesContent.popularSection.description}
        </p>
      </div>

      <ExperienceFilters
        filters={filters}
        onChange={updateFilter}
        onClear={clearFilters}
      />

      <div className="mb-4 mt-5 flex items-center justify-between">
        <p className="text-xs text-gray-500">
          Showing {visibleExperiences.length}{" "}
          {visibleExperiences.length === 1 ? "experience" : "experiences"}
        </p>
      </div>

      {visibleExperiences.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              isFavorite={favorites.includes(experience.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
          <p className="text-sm text-gray-600">
            {experiencesContent.popularSection.emptyMessage}
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            {experiencesContent.popularSection.clearFilters}
          </button>
        </div>
      )}
    </section>
  );
}
