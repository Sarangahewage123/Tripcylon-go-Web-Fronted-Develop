
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { dashboardHero } from "../../data/Dashboard";

function DashboardHero() {
  return (
    <section
      className="relative flex min-h-[245px] items-center overflow-hidden rounded-[20px] bg-cover bg-center px-7 py-8 sm:px-12 lg:min-h-[278px]"
      style={{
        backgroundImage: `url("${dashboardHero.image}")`,
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/45 to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 max-w-[480px]">
        <h1 className="text-3xl font-extrabold leading-tight text-[#063F2C] sm:text-4xl lg:text-5xl">
          {dashboardHero.title}

          <span className="block text-[#43815C]">
            {dashboardHero.highlight} 👋
          </span>
        </h1>

        <p className="mt-3 max-w-sm text-sm font-medium text-gray-900 sm:text-base">
          {dashboardHero.description}
        </p>

        <Link
          to={dashboardHero.buttonLink}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#06442F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0b6342]"
        >
          {dashboardHero.buttonText}
          <ArrowRight size={18} />
        </Link>
      </div>

      {/* Slider decoration */}
      <button
        type="button"
        aria-label="Previous banner"
        className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-900 shadow-md sm:flex"
      >
        <ChevronLeft size={25} />
      </button>

      <button
        type="button"
        aria-label="Next banner"
        className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-900 shadow-md sm:flex"
      >
        <ChevronRight size={25} />
      </button>

      {/* Slider indicators */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        <span className="h-2.5 w-6 rounded-full bg-white" />
        <span className="h-2.5 w-2.5 rounded-full border-2 border-white" />
        <span className="h-2.5 w-2.5 rounded-full border-2 border-white" />
        <span className="h-2.5 w-2.5 rounded-full border-2 border-white" />
      </div>
    </section>
  );
}

export default DashboardHero;
