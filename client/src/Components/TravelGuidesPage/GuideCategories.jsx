
import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import {
  guideCategories,
  travelGuidesContent,
} from "../../data/TravelGuides";

export default function GuideCategories() {
  const content = travelGuidesContent.categories;

  return (
    <section className="py-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900 text-white">
            <Compass size={23} />
          </span>

          <div>
            <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
              {content.title}
            </h2>
            <p className="text-sm text-gray-600">{content.subtitle}</p>
          </div>
        </div>

        <Link
          to="/travel-guides/categories"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-800 px-4 py-2.5 text-xs font-semibold text-emerald-950 transition hover:bg-emerald-900 hover:text-white"
        >
          {content.button}
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {guideCategories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              to={category.link}
              key={category.id}
              className="group flex min-h-[110px] flex-col items-center justify-center gap-2 rounded-xl border border-[#e8e5d7] bg-[#f4f3e7] p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-emerald-700 hover:bg-emerald-50 hover:shadow-md"
            >
              <Icon
                size={34}
                strokeWidth={2.5}
                className="text-emerald-950 transition group-hover:scale-110"
              />

              <span className="text-sm font-bold text-emerald-950">
                {category.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
