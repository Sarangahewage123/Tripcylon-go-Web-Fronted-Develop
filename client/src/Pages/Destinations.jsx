
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import MainLayout from "../Components/layout/MainLayout";

import DestinationsHero from "../Components/DestinationPage/DestinationsHero";
import FeaturedDestination from "../Components/DestinationPage/FeaturedDestination";
import DestinationFilters from "../Components/DestinationPage/DestinationFilters";
import DestinationsGrid from "../Components/DestinationPage/DestinationsGrid";
import RegionsSection from "../Components/DestinationPage/RegionsSection";
import TripCallToAction from "../Components/DestinationPage/TripCallToAction";

import { destinationData } from "../data/Destinations";

const PAGE_SIZE = 4;

const initialFilters = {
  query: "",
  region: "",
  category: "",
  sort: "popularity",
};

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState(() => ({
    ...initialFilters,
    query: searchParams.get("q") || "",
    region: searchParams.get("region") || "",
    category: searchParams.get("category") || "",
    sort: searchParams.get("sort") || "popularity",
  }));

  const [appliedFilters, setAppliedFilters] = useState(() => ({
    ...initialFilters,
    query: searchParams.get("q") || "",
    region: searchParams.get("region") || "",
    category: searchParams.get("category") || "",
    sort: searchParams.get("sort") || "popularity",
  }));

  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState("grid");
  const [favorites, setFavorites] = useState([]);

  const filteredDestinations = useMemo(() => {
    const query = appliedFilters.query.trim().toLowerCase();

    const results = destinationData.filter((destination) => {
      const matchesQuery =
        !query ||
        destination.name.toLowerCase().includes(query) ||
        destination.region.toLowerCase().includes(query) ||
        destination.category.toLowerCase().includes(query) ||
        destination.description.toLowerCase().includes(query);

      const matchesRegion =
        !appliedFilters.region ||
        destination.region === appliedFilters.region;

      const matchesCategory =
        !appliedFilters.category ||
        destination.category === appliedFilters.category;

      return matchesQuery && matchesRegion && matchesCategory;
    });

    return [...results].sort((a, b) => {
      if (appliedFilters.sort === "name") {
        return a.name.localeCompare(b.name);
      }

      if (appliedFilters.sort === "name-desc") {
        return b.name.localeCompare(a.name);
      }

      return b.popularity - a.popularity;
    });
  }, [appliedFilters]);

  const totalItems = filteredDestinations.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);

  const paginatedDestinations = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;

    return filteredDestinations.slice(
      startIndex,
      startIndex + PAGE_SIZE
    );
  }, [filteredDestinations, currentPage]);

  function handleSearch() {
    setAppliedFilters({ ...filters });
    setCurrentPage(1);

    const params = new URLSearchParams();

    if (filters.query.trim()) {
      params.set("q", filters.query.trim());
    }

    if (filters.region) {
      params.set("region", filters.region);
    }

    if (filters.category) {
      params.set("category", filters.category);
    }

    if (filters.sort !== "popularity") {
      params.set("sort", filters.sort);
    }

    setSearchParams(params);
  }

  function handleSelectRegion(region) {
    const nextFilters = { ...filters, region };

    setFilters(nextFilters);
    setAppliedFilters(nextFilters);
    setCurrentPage(1);

    const params = new URLSearchParams(searchParams);

    if (region) {
      params.set("region", region);
    } else {
      params.delete("region");
    }

    setSearchParams(params);
  }

  function handleClearFilters() {
    setFilters({ ...initialFilters });
    setAppliedFilters({ ...initialFilters });
    setCurrentPage(1);
    setSearchParams({});
  }

  function handleToggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  }

  function handlePageChange(page) {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("destinations-grid")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <MainLayout>
      <DestinationsHero />

      <FeaturedDestination />

      <DestinationFilters
        filters={filters}
        setFilters={setFilters}
        onSearch={handleSearch}
      />

      <div id="destinations-grid" className="scroll-mt-24">
        <DestinationsGrid
          destinations={paginatedDestinations}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          view={view}
          setView={setView}
          onClearFilters={handleClearFilters}
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          pageSize={PAGE_SIZE}
          onPageChange={handlePageChange}
        />
      </div>

      <RegionsSection
        selectedRegion={appliedFilters.region}
        onSelectRegion={handleSelectRegion}
      />

      <TripCallToAction />
    </MainLayout>
  );
}
