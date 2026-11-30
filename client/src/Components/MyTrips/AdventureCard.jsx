
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";

function AdventureCard() {
  return (
    <div
      className="relative flex min-h-[265px] flex-col justify-end overflow-hidden rounded-[20px] bg-cover bg-center p-5 text-white"
      style={{
        backgroundImage: "url('/images/gallefort2.jpeg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#003F2B]/95 via-[#003F2B]/45 to-transparent" />

      <div className="relative z-10">
        <h3 className="flex items-center gap-2 text-lg font-extrabold">
          <MapPin size={22} />
          Plan Your Next Adventure
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-white/90">
          Discover more amazing places in Sri Lanka!
        </p>

        <Link
          to="/destinations"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-[#06442F] transition hover:bg-[#F1EBD9]"
        >
          Explore Destinations
          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}

export default AdventureCard;
