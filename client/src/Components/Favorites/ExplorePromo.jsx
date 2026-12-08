
import { Compass, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { explorePromo } from "../../data/Favorites";

function ExplorePromo() {
  return (
    <section
      className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-cover bg-center px-6 py-8 text-center text-white"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0,45,75,0.12), rgba(0,45,75,0.55)), url("${explorePromo.image}")`,
      }}
    >
      <div className="relative z-10">
        <h2 className="font-serif text-4xl italic leading-tight sm:text-[42px]">
          Keep Exploring
          <br />
          Sri Lanka
        </h2>

        <div className="mx-auto mt-3 h-1.5 w-32 -rotate-6 rounded-full bg-yellow-400" />

        <p className="mx-auto mt-8 max-w-[230px] text-base leading-6">
          Discover more amazing places and save them to your favorites.
        </p>

        <Link
          to="/destinations"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#064B35] shadow transition hover:bg-[#F3F7F1]"
        >
          <Compass size={19} />
          Explore Destinations
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export default ExplorePromo;
