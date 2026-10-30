
import { experienceData, homeContent } from "../../data/Home";
import ExperienceCard from "./ExperienceCard";

export default function ExperiencesSection() {
  const { experiences } = homeContent;

  return (
    <section className="bg-[#f0f4eb] py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            <span className="h-0.5 w-5 bg-emerald-700" />
            {experiences.eyebrow}
          </p>

          <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-950 sm:text-4xl">
            {experiences.title}
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            {experiences.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {experienceData.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
