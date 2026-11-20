import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Search } from "lucide-react";

import { travelGuidesContent } from "../../data/TravelGuides.js";
import travelGuideHero from "../../assets/TravelGuidePage/travel-guide-hero.jpeg";

export default function TravelGuidesHero() {
  const content = travelGuidesContent.hero;

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();

    if (!search.trim()) return;

    navigate(
      `/travel-guides?search=${encodeURIComponent(search.trim())}`
    );
  };

  return (
    <section
      className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center sm:min-h-[340px] lg:min-h-[380px]"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(4,45,32,.88), rgba(4,45,32,.48), rgba(4,45,32,.05)), url(${travelGuideHero})`,
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="max-w-xl text-white">

          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold">
            <BookOpen size={17} />
            {content.badge}
          </span>

          {/* Heading */}
          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {content.title}
            <span className="block text-amber-400">
              {content.highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
            {content.description}
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-6 flex max-w-md items-center rounded-full bg-white p-1.5 shadow-lg"
          >
            <Search
              className="ml-3 shrink-0 text-emerald-950"
              size={19}
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={content.placeholder}
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-500"
            />

            <button
              type="submit"
              aria-label="Search travel guides"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white transition hover:bg-emerald-700"
            >
              <ArrowRight size={20} />
            </button>
          </form>

        </div>
      </div>

      {/* Bottom Curve */}
      <div className="absolute -bottom-1 left-0 h-8 w-full rounded-t-[50%] bg-[#faf9f1] sm:h-12" />
    </section>
  );
}