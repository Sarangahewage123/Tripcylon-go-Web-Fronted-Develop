
import { Heart } from "lucide-react";
import { favoritesHero } from "../../data/Favorites";

function FavoritesHero() {
  return (
    <section
      className="relative flex min-h-[175px] items-center overflow-hidden rounded-[20px] bg-cover bg-center px-7 py-7 sm:px-10"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.78) 35%, rgba(255,255,255,0.02) 75%), url("${favoritesHero.image}")`,
      }}
    >
      <div className="relative z-10 max-w-[440px]">
        <div className="flex items-center gap-4 text-[#064B35]">
          <Heart size={54} strokeWidth={2.5} />
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            My Favorites
          </h1>
        </div>

        <p className="mt-3 max-w-[360px] text-base font-medium leading-6 text-gray-900 sm:text-lg">
          Your saved destinations and experiences for future adventures.
        </p>

        <div className="mt-3 h-1.5 w-28 -rotate-3 rounded-full bg-[#F5B82E]" />
      </div>
    </section>
  );
}

export default FavoritesHero;
