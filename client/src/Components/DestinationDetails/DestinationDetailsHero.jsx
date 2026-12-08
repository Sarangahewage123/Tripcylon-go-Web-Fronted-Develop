
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  MapPin,
  Mountain,
  ChevronRight,
} from "lucide-react";

export default function DestinationDetailsHero({
  destination,
  isFavorite,
  onToggleFavorite,
}) {
  const gallery =
    destination.gallery?.length > 0
      ? destination.gallery
      : [
          {
            image: destination.heroImage,
            alt: destination.name,
          },
        ];

  const [selectedImage, setSelectedImage] = useState(0);

  // Automatically change the hero image every 5 seconds.
  useEffect(() => {
    if (gallery.length <= 1) return;

    const intervalId = setInterval(() => {
      setSelectedImage(
        (currentIndex) => (currentIndex + 1) % gallery.length
      );
    }, 3000);

    return () => clearInterval(intervalId);
  }, [destination.id, gallery.length]);

  return (
    <section className="relative isolate overflow-hidden bg-emerald-950 text-white">
      {/* Hero background slideshow */}
      {gallery.map((image, index) => (
        <img
          key={`${destination.id}-${image.image}-${index}`}
          src={image.image || destination.heroImage}
          alt={image.alt || destination.name}
          aria-hidden={index !== selectedImage}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            index === selectedImage
              ? "opacity-100"
              : "opacity-0"
          }`}
        />
      ))}

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#062e2b]/90 via-[#062e2b]/60 to-[#062e2b]/10" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:py-14 lg:grid-cols-[1fr_110px] lg:items-center lg:px-8">
        <div className="max-w-2xl">
          {/* Breadcrumb navigation */}
          <nav className="mb-4 flex items-center gap-1 text-xs text-white/85">
            <Link to="/" className="hover:underline">
              Home
            </Link>

            <ChevronRight size={13} />

            <Link to="/destinations" className="hover:underline">
              Destinations
            </Link>

            <ChevronRight size={13} />

            <span>{destination.name}</span>
          </nav>

          {/* Destination title */}
          <h1 className="font-serif text-4xl font-bold sm:text-5xl lg:text-6xl">
            Discover {destination.name}
          </h1>

          {/* Destination information */}
          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm">
            <span className="flex items-center gap-2">
              <MapPin size={17} />
              {destination.province}, {destination.country}
            </span>

            <span className="flex items-center gap-2">
              <Mountain size={18} />
              {destination.category}
            </span>
          </div>

          {/* Destination description */}
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
            {destination.heroDescription}
          </p>

          {/* Favorite button */}
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-pressed={isFavorite}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            <Heart
              size={17}
              fill={isFavorite ? "currentColor" : "none"}
            />

            {isFavorite
              ? "Saved to Favorites"
              : "Save to Favorites"}
          </button>
        </div>

        {/* Clickable image thumbnails */}
        <div className="flex gap-3 lg:flex-col">
          {gallery.slice(0, 4).map((image, index) => (
            <button
              key={`${destination.id}-${image.image}-${index}`}
              type="button"
              aria-label={`View image ${index + 1}`}
              aria-pressed={selectedImage === index}
              onClick={() => setSelectedImage(index)}
              className={`relative h-16 flex-1 overflow-hidden rounded-lg border-2 transition lg:h-14 lg:flex-none ${
                selectedImage === index
                  ? "border-amber-300"
                  : "border-white/60 hover:border-white"
              }`}
            >
              <img
                src={image.image || destination.heroImage}
                alt={image.alt || destination.name}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
