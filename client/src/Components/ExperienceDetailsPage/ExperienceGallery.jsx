import { useState } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";

export default function ExperienceGallery({ experience }) {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = experience.gallery || [];

  const showNext = () => {
    setSelectedImage((current) => (current + 1) % images.length);
  };

  const showPrevious = () => {
    setSelectedImage(
      (current) => (current - 1 + images.length) % images.length
    );
  };

  if (!images.length) return null;

  return (
    <section className="rounded-2xl bg-white/70 p-3 shadow-sm">
      <h3 className="mb-3 font-bold text-[#064333]">Photo Gallery</h3>

      <button
        onClick={() => setSelectedImage(0)}
        className="group relative block w-full overflow-hidden rounded-xl"
      >
        <img
          src={images[0]}
          alt={experience.title}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-[#064333]/90 p-2 text-white">
          <Maximize2 size={16} />
        </span>
      </button>

      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {images.slice(1, 5).map((image, index) => (
          <button
            key={image}
            onClick={() => setSelectedImage(index + 1)}
            className="overflow-hidden rounded-lg"
          >
            <img
              src={image}
              alt={`${experience.title} ${index + 2}`}
              className="h-16 w-full object-cover transition hover:scale-110"
            />
          </button>
        ))}
      </div>

      {selectedImage !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 text-white"
          >
            <X size={30} />
          </button>

          <button
            onClick={showPrevious}
            className="absolute left-4 text-white"
          >
            <ChevronLeft size={35} />
          </button>

          <img
            src={images[selectedImage]}
            alt={experience.title}
            className="max-h-[85vh] max-w-[85vw] rounded-xl object-contain"
          />

          <button
            onClick={showNext}
            className="absolute right-4 text-white"
          >
            <ChevronRight size={35} />
          </button>
        </div>
      )}
    </section>
  );
}