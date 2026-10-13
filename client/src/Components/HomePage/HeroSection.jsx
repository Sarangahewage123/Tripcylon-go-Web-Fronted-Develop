
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { homeContent } from "../../data/Home";

import heroBgImg from "../../assets/hero-bg-img.png";

export default function HeroSection() {
  const { hero } = homeContent;

  return (
    <section className="relative flex min-h-[440px] items-center overflow-hidden sm:min-h-[500px] lg:min-h-[570px]">
      <img
  src={heroBgImg}
  alt="Sri Lankan mountain landscape"
  className="absolute inset-0 h-full w-full object-cover"
/>

      <div className="absolute inset-0 bg-gradient-to-r from-[#062e35]/85 via-[#062e35]/45 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-16 lg:px-8">
        <div className="max-w-2xl text-white">
          <p className="mb-4 font-serif text-lg italic text-white/90 sm:text-xl">
            {hero.eyebrow}
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Discover the{" "}
            <span className="italic text-emerald-200">Magic</span>
            <br />
            of Sri Lanka
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
            {hero.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              {hero.exploreButton} <ArrowRight size={17} />
            </Link>

            <Link
              to="/trip-planner"
              className="rounded-xl border border-white/80 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {hero.planButton}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
