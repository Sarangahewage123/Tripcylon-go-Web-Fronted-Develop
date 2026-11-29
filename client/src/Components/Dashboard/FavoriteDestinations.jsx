
import { Link } from "react-router-dom";
import { Heart, MapPin, ArrowRight } from "lucide-react";
import { favoriteDestinations } from "../../data/Dashboard";

function FavoriteDestinations() {
  return (
    <section className="rounded-2xl border border-[#eae8e1] bg-white p-4 shadow-sm sm:p-5">

      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#101D19] sm:text-xl">
          <Heart size={23} className="fill-[#06442F] text-[#06442F]" />
          Your Favorites
        </h2>

        <Link
          to="/favorites"
          className="flex items-center gap-1 text-sm font-bold text-[#06442F] hover:underline"
        >
          View All <ArrowRight size={17} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {favoriteDestinations.map((destination) => (
          <Link
            to={destination.link}
            key={destination.id}
            className="group relative h-[155px] overflow-hidden rounded-xl sm:h-[185px]"
          >
            <img
              src={destination.image}
              alt={destination.name}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            <Heart
              size={21}
              className="absolute right-3 top-3 fill-red-500 text-red-500"
            />

            <div className="absolute bottom-3 left-3 text-white">
              <h3 className="text-sm font-bold sm:text-base">
                {destination.name}
              </h3>

              <p className="mt-1 flex items-center gap-1 text-xs font-medium">
                <MapPin size={13} />
                {destination.location}
              </p>
            </div>
          </Link>
        ))}
      </div>

    </section>
  );
}

export default FavoriteDestinations;
