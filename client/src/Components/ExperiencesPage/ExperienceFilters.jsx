import { experiencesContent } from "../../data/Experiences";

export default function ExperienceFilters({
  filters,
  onChange,
  onClear,
}) {
  const { filterOptions, popularSection, icons } = experiencesContent;

  const selectClass =
    "h-10 w-full min-w-0 rounded-lg border border-gray-200 bg-white px-2 text-xs text-emerald-950 outline-none transition focus:border-emerald-700";

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr_auto]">
        
        {/* Search */}
        <label className="relative flex items-center">
          <icons.Search
            size={16}
            className="absolute left-3 text-emerald-900"
          />

          <input
            type="search"
            value={filters.search}
            onChange={(event) =>
              onChange("search", event.target.value)
            }
            placeholder={popularSection.searchPlaceholder}
            className="h-10 w-full min-w-0 rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-xs outline-none focus:border-emerald-700"
          />
        </label>

        {/* Category */}
        <label className="relative flex items-center">
          <icons.SlidersHorizontal
            size={15}
            className="absolute left-2.5 z-10 text-emerald-900"
          />

          <select
            aria-label="Filter by category"
            value={filters.category}
            onChange={(event) =>
              onChange("category", event.target.value)
            }
            className={`${selectClass} pl-8`}
          >
            {filterOptions.categories.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value === "all"
                  ? popularSection.filters.category
                  : option.label}
              </option>
            ))}
          </select>
        </label>

        {/* Location */}
        <label className="relative flex items-center">
          <icons.MapPin
            size={15}
            className="absolute left-2.5 z-10 text-emerald-900"
          />

          <select
            aria-label="Filter by location"
            value={filters.location}
            onChange={(event) =>
              onChange("location", event.target.value)
            }
            className={`${selectClass} pl-8`}
          >
            {filterOptions.locations.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value === "all"
                  ? popularSection.filters.location
                  : option.label}
              </option>
            ))}
          </select>
        </label>

        {/* Duration */}
        <label className="relative flex items-center">
          <icons.Clock
            size={15}
            className="absolute left-2.5 z-10 text-emerald-900"
          />

          <select
            aria-label="Filter by duration"
            value={filters.duration}
            onChange={(event) =>
              onChange("duration", event.target.value)
            }
            className={`${selectClass} pl-8`}
          >
            {filterOptions.durations.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value === "all"
                  ? popularSection.filters.duration
                  : option.label}
              </option>
            ))}
          </select>
        </label>

        {/* Sort */}
        <label className="relative flex items-center">
          <icons.SlidersHorizontal
            size={15}
            className="absolute left-2.5 z-10 text-emerald-900"
          />

          <select
            aria-label="Sort experiences"
            value={filters.sort}
            onChange={(event) =>
              onChange("sort", event.target.value)
            }
            className={`${selectClass} pl-8`}
          >
            {filterOptions.sorting.map((option) => (
              <option key={option.value} value={option.value}>
                {option.value === "popular"
                  ? popularSection.filters.sort
                  : option.label}
              </option>
            ))}
          </select>
        </label>

        {/* Clear Filters */}
        <button
          type="button"
          onClick={onClear}
          className="h-10 rounded-lg border border-emerald-800/25 px-3 text-xs font-semibold text-emerald-950 transition hover:bg-emerald-50"
        >
          {popularSection.clearFilters}
        </button>
      </div>
    </div>
  );
}