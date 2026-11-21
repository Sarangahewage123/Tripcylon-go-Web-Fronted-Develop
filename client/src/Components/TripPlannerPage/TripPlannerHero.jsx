import { ArrowRight, Send } from "lucide-react";
import { tripPlannerContent } from "../../data/TripPlanner";

function TripPlannerHero({ onStart }) {
  const content = tripPlannerContent.hero;

  return (
    <section
      className="relative flex min-h-[480px] items-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(10,35,25,.82), rgba(10,35,25,.25)), url('/TripPlanner/tripplanner-hero.jpeg')",
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            <Send size={15} />
            {content.badge}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {content.title}
            <span className="mt-2 block text-emerald-300">
              {content.highlight}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/85 sm:text-lg">
            {content.description}
          </p>

          <button
            type="button"
            onClick={onStart}
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-6 py-3.5 font-semibold text-white transition hover:bg-emerald-700"
          >
            {content.button}
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Bottom Curve */}
      <div className="absolute -bottom-1 left-0 h-8 w-full rounded-t-[50%] bg-[#faf9f1] sm:h-12" />
    </section>
  );
}

export default TripPlannerHero;