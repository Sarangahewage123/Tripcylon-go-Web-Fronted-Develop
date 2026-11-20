
import { Compass } from "lucide-react";

import {
  guideCategories,
  travelGuidesContent,
} from "../../data/TravelGuides";

export default function GuideCategories({
  selectedCategory,
  onSelectCategory,
}) {
  const content = travelGuidesContent.categories;

  return (
    <section className="py-5">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900 text-white">
          <Compass size={23} />
        </span>

        <div>
          <h2 className="text-xl font-bold text-emerald-950 sm:text-2xl">
            {content.title}
          </h2>

          <p className="text-sm text-gray-600">
            {content.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {guideCategories.map((category) => {
          const Icon = category.icon;
          const isActive = selectedCategory === category.id;

          return (
            <button
              type="button"
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={isActive}
              className={`group flex min-h-[110px] flex-col items-center justify-center gap-2 rounded-xl border p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-md ${
                isActive
                  ? "border-emerald-800 bg-emerald-900 text-white shadow-md"
                  : "border-[#e8e5d7] bg-[#f4f3e7] text-emerald-950 hover:border-emerald-700 hover:bg-emerald-50"
              }`}
            >
              <Icon
                size={34}
                strokeWidth={2.5}
                className={`transition group-hover:scale-110 ${
                  isActive ? "text-white" : "text-emerald-950"
                }`}
              />

              <span
                className={`text-sm font-bold ${
                  isActive ? "text-white" : "text-emerald-950"
                }`}
              >
                {category.title}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => onSelectCategory("all")}
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
            selectedCategory === "all"
              ? "border-emerald-900 bg-emerald-900 text-white"
              : "border-emerald-800 text-emerald-950 hover:bg-emerald-900 hover:text-white"
          }`}
        >
          All Guides
        </button>
      </div>
    </section>
  );
}
