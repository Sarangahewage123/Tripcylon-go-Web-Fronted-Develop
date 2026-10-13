
import { destinationsContent, destinationFilterOptions } from "../../data/Destinations";
import {
  Search,
  MapPin,
  Compass,
  SlidersHorizontal,
} from "lucide-react";

export default function DestinationFilters({
  filters,
  setFilters,
  onSearch,
}) {
  const { filters: labels } = destinationsContent;

  return (
    <section className="mx-auto max-w-7xl px-5 pt-5 lg:px-8">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
        className="grid gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-lg shadow-gray-900/5 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.1fr_1fr_1fr_auto]"
      >
        <label className="flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
          <Search size={20} className="shrink-0 text-emerald-800" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-gray-800">
              {labels.searchLabel}
            </span>
            <input
              value={filters.query}
              onChange={(event) =>
                setFilters({ ...filters, query: event.target.value })
              }
              placeholder={labels.searchPlaceholder}
              className="mt-1 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
          <MapPin size={20} className="shrink-0 text-emerald-800" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-gray-800">
              {labels.regionLabel}
            </span>
            <select
              value={filters.region}
              onChange={(event) =>
                setFilters({ ...filters, region: event.target.value })
              }
              className="mt-1 w-full bg-transparent text-sm text-gray-500 outline-none"
            >
              <option value="">{labels.allRegions}</option>
              {destinationFilterOptions.regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
          <Compass size={20} className="shrink-0 text-emerald-800" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-gray-800">
              {labels.categoryLabel}
            </span>
            <select
              value={filters.category}
              onChange={(event) =>
                setFilters({ ...filters, category: event.target.value })
              }
              className="mt-1 w-full bg-transparent text-sm text-gray-500 outline-none"
            >
              <option value="">{labels.allCategories}</option>
              {destinationFilterOptions.categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
          <SlidersHorizontal size={20} className="shrink-0 text-emerald-800" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-gray-800">
              {labels.sortLabel}
            </span>
            <select
              value={filters.sort}
              onChange={(event) =>
                setFilters({ ...filters, sort: event.target.value })
              }
              className="mt-1 w-full bg-transparent text-sm text-gray-500 outline-none"
            >
              {labels.sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </span>
        </label>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          <Search size={17} />
          {labels.searchButton}
        </button>
      </form>
    </section>
  );
}
