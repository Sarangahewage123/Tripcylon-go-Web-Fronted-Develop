
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { experiencesContent } from "../../data/Experiences";

export default function ExperienceCTA() {
  const { cta } = experiencesContent;

  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
      <div className="overflow-hidden rounded-xl bg-[#e1eee3]">
        <div className="grid md:grid-cols-[0.8fr_1.5fr]">
          <img
            src={cta.image}
            alt="Travelers enjoying a journey through Sri Lanka"
            loading="lazy"
            className="h-44 w-full object-cover md:h-full md:min-h-36"
          />

          <div className="flex flex-col gap-4 p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-900">
                {cta.eyebrow}
              </p>

              <h2 className="mt-2 text-xl font-extrabold leading-tight text-emerald-950 sm:text-2xl">
                {cta.title}
              </h2>

              <p className="mt-2 text-sm leading-5 text-emerald-950/80">
                {cta.description}
              </p>
            </div>

            <Link
              to="/trip-planner"
              className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-emerald-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 md:self-center"
            >
              {cta.button}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
