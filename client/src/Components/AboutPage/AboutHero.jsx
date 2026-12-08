
import { Users } from "lucide-react";
import { aboutHero } from "../../data/About";

export default function AboutHero() {
  return (
    <section className="relative min-h-[360px] overflow-hidden sm:min-h-[420px] lg:min-h-[460px]">
      <img
        src={aboutHero.image}
        alt="Explore the beauty of Sri Lanka"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#003d2b]/95 via-[#00432f]/70 to-transparent" />

      <div className="relative mx-auto flex min-h-[360px] max-w-7xl items-center px-5 py-14 sm:min-h-[420px] sm:px-6 lg:min-h-[460px] lg:px-8">
        <div className="max-w-2xl text-white">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-800/90 px-4 py-2 text-sm font-semibold">
            <Users size={17} />
            {aboutHero.badge}
          </div>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {aboutHero.title}
            <br />
            Behind{" "}
            <span className="text-[#ffbd38]">
              TripCylon Go
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-white/95 sm:text-lg">
            {aboutHero.description}
          </p>

          <div className="mt-5 h-1 w-28 -rotate-2 rounded-full bg-[#ffbd38]" />
        </div>
      </div>

      <div className="absolute -bottom-1 left-0 h-8 w-full rounded-t-[50%] bg-[#faf9f1] sm:h-12" />
    </section>
  );
}
