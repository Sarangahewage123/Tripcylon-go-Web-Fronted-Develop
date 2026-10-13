
import { destinationsContent } from "../../data/Destinations";

export default function DestinationsHero() {
  const { hero } = destinationsContent;

  return (
    <section className="relative flex min-h-[205px] items-center overflow-hidden sm:min-h-[240px] lg:min-h-[265px]">
      <img
        src="src/assets/destinationhero.jpeg"
        alt="Sri Lankan mountains and scenic landscapes"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#073c37]/85 via-[#073c37]/45 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-10 lg:px-8">
        <p className="text-xs font-medium text-white/90 sm:text-sm">
          {hero.breadcrumb}
        </p>

        <h1 className="mt-3 font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
          {hero.title}
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
          {hero.description}
        </p>
      </div>
    </section>
  );
}
