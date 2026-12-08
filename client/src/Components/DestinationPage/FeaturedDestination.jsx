
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Star,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

import {
  destinationsContent,
  featuredDestinations,
} from "../../data/Destinations";

export default function FeaturedDestination() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);

  const slideTimeout = useRef(null);

  const destination = featuredDestinations[activeIndex];
  const displayedDestination = featuredDestinations[displayedIndex];
  const { featured } = destinationsContent;

  // Clear pending animation when the component unmounts.
  useEffect(() => {
    return () => clearTimeout(slideTimeout.current);
  }, []);

  // Change to the selected destination with an animation.
  function goToDestination(index) {
    if (
      isSliding ||
      index === displayedIndex ||
      featuredDestinations.length < 2
    ) {
      return;
    }

    setActiveIndex(index);
    setIsSliding(true);

    clearTimeout(slideTimeout.current);

    slideTimeout.current = setTimeout(() => {
      setDisplayedIndex(index);
      setIsSliding(false);
    }, 650);
  }

  // Automatically advance every 3   seconds.
  useEffect(() => {
    if (featuredDestinations.length < 2) return;

    const autoplayInterval = setInterval(() => {
      setActiveIndex((currentIndex) => {
        const nextIndex =
          (currentIndex + 1) % featuredDestinations.length;

        setDisplayedIndex(nextIndex);
        setIsSliding(false);

        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(autoplayInterval);
  }, []);

  function handleNext() {
    if (isSliding || featuredDestinations.length < 2) return;

    const nextIndex =
      (displayedIndex + 1) % featuredDestinations.length;

    goToDestination(nextIndex);
  }

  function handleSelect(index) {
    goToDestination(index);
  }

  if (!featuredDestinations.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pt-5 lg:px-8">
      <div className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white/70 shadow-sm md:grid-cols-2">
      
        {/* Side-to-side image slideshow */}
        <div className="relative h-52 overflow-hidden sm:h-64 md:h-full md:min-h-[205px]">
          {isSliding && (
            <img
              key={`old-${displayedDestination.id}`}
              src={displayedDestination.image}
              alt={displayedDestination.name}
              className="featured-slide-out absolute inset-0 h-full w-full object-cover"
            />
          )}

          <img
            key={`new-${destination.id}`}
            src={destination.image}
            alt={destination.name}
            className={`absolute inset-0 h-full w-full object-cover ${
              isSliding
                ? "featured-slide-in"
                : "featured-slide-static"
            }`}
          />

          {/* Next arrow */}
          <button
            type="button"
            onClick={handleNext}
            disabled={isSliding || featuredDestinations.length < 2}
            aria-label="Show next featured destination"
            className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/90 text-emerald-900 shadow-lg backdrop-blur-sm transition duration-300 hover:scale-110 hover:bg-emerald-800 hover:text-white disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight size={24} strokeWidth={2.5} />
          </button>

          {/* Image counter */}
          <span className="absolute bottom-5 left-4 z-10 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {activeIndex + 1} / {featuredDestinations.length}
          </span>
        </div>

        {/* Destination details */}
        <div className="relative flex flex-col justify-center p-6 sm:p-8">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            <Star size={14} fill="currentColor" />
            {featured.label}
          </p>

          <h2 className="mt-2 font-serif text-3xl font-bold text-emerald-950">
            {destination.name}
          </h2>

          <p className="mt-2 flex items-center gap-2 text-sm text-emerald-900">
            <MapPin size={16} />
            {destination.region}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-6 text-gray-600">
            {destination.description}
          </p>

          <Link
            to={`/destinations/${destination.id}`}
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-900 hover:shadow-lg"
          >
            {featured.buttonText}
            <ArrowRight size={16} />
          </Link>

          {/* Destination indicators */}
          <div
            className="mt-5 flex items-center gap-2 md:absolute md:bottom-5 md:right-6 md:mt-0"
            aria-label="Featured destinations"
          >
            {featuredDestinations.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-pressed={activeIndex === index}
                disabled={isSliding}
                onClick={() => handleSelect(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ease-out ${
                  activeIndex === index
                    ? "w-7 bg-emerald-800"
                    : "w-2.5 bg-gray-300 hover:w-5 hover:bg-emerald-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
