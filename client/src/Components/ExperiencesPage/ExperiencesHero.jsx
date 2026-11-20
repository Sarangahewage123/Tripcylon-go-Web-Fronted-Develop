import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { experiencesContent } from "../../data/Experiences";

export default function ExperiencesHero() {
  const { hero } = experiencesContent;

  return (
    <section
      className="relative flex min-h-[310px] items-center overflow-hidden bg-cover bg-center sm:min-h-[340px] lg:min-h-[360px]"
      style={{ backgroundImage: `url(${hero.image})` }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#062c22]/90 via-[#073a2d]/55 to-transparent" />

      {/* Hero Content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 py-12 lg:px-8">
        <div className="max-w-xl text-white">
          <span className="inline-flex rounded-full bg-emerald-900/85 px-4 py-2 text-[10px] font-bold tracking-wide sm:text-xs">
            {hero.eyebrow}
          </span>

          <h1 className="mt-4 max-w-lg text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {hero.title}
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-6 text-white/95 sm:text-base">
            {hero.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#popular-experiences"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-amber-300"
            >
              {hero.primaryButton}
              <ArrowRight size={17} />
            </a>

            <Link
              to="/trip-planner"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/80 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {hero.secondaryButton}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Curve */}
      <div className="absolute -bottom-1 left-0 h-8 w-full rounded-t-[50%] bg-[#faf9f1] sm:h-12" />
    </section>
  );
}