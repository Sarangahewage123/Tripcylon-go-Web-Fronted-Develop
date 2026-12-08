
import { Link } from "react-router-dom";
import { Map, ArrowRight } from "lucide-react";
import { destinationsContent } from "../../data/Destinations";

export default function TripCallToAction() {
  const { cta } = destinationsContent;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#064536] via-[#0c6248] to-[#176a4b] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:py-10">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
            <Map size={28} />
          </span>

          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              {cta.title}
            </h2>
            <p className="mt-2 text-sm text-emerald-50">
              {cta.description}
            </p>
          </div>
        </div>

        <Link
          to="/trip-planner"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#fffdf5] px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-100"
        >
          {cta.buttonText}
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
