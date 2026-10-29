
import { ArrowRight } from "lucide-react";
import { experiencesContent } from "../../data/Experiences";

export default function ExperienceCategories({ onSelectCategory }) {
  const { categoriesSection } = experiencesContent;

  return (
    <section className="mx-auto max-w-7xl px-5 py-7 lg:px-8 lg:py-9">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-emerald-950">
          {categoriesSection.title}
        </h2>
        <p className="mt-1 text-sm text-emerald-950/80">
          {categoriesSection.description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoriesSection.categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className="group relative h-36 overflow-hidden rounded-xl text-left sm:h-36 lg:h-36"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 text-white">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-950/85">
                  <Icon size={21} />
                </span>

                <span className="flex-1 text-sm font-bold">
                  {category.name}
                </span>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 transition group-hover:bg-white group-hover:text-emerald-950">
                  <ArrowRight size={17} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
