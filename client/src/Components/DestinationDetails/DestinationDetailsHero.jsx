
import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MapPin, Mountain, ChevronRight } from "lucide-react";

export default function DestinationDetailsHero({
  destination,
  isFavorite,
  onToggleFavorite,
}) {
  const [selectedImage, setSelectedImage] = useState(0);

  const gallery =
    destination.gallery?.length > 0
      ? destination.gallery
      : [{ image: destination.heroImage, alt: destination.name }];

  const activeImage = gallery[selectedImage] || gallery[0];

  return (
    <section className="relative overflow-hidden bg-emerald-950 text-white">
      <img
        src={activeImage.image || destination.heroImage}
        alt={activeImage.alt || destination.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#062e2b]/90 via-[#062e2b]/60 to-[#062e2b]/10" />

      <div className="relative mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:py-14 lg:grid-cols-[1fr_110px] lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <nav className="mb-4 flex items-center gap-1 text-xs text-white/85">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight size={13} />
            <Link to="/destinations" className="hover:underline">Destinations</Link>
            <ChevronRight size={13} />
            <span>{destination.name}</span>
          </nav>

          <h1 className="font-serif text-4xl font-bold sm:text-5xl lg:text-6xl">
            Discover {destination.name}
          </h1>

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

          <p className="mt-4 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
            {destination.heroDescription}
          </p>

          <button
            type="button"
            onClick={onToggleFavorite}
            aria-pressed={isFavorite}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? "Saved to Favorites" : "Save to Favorites"}
          </button>
        </div>

        <div className="flex gap-3 lg:flex-col">
          {gallery.slice(0, 4).map((image, index) => (
            <button
              key={`${image.image}-${index}`}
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
                src={image.image}
                alt={image.alt || destination.name}
                className="h-full w-full object-cover"
              />
              {index === 3 && gallery.length > 4 && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-bold">
                  +{gallery.length - 4}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
