
import { coreValues } from "../../data/About";

export default function CoreValues() {
  return (
    <section className="grid gap-8 border-t border-[#e5e2d5] py-12 lg:grid-cols-[0.9fr_1.6fr] lg:items-center lg:gap-10">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-emerald-800" />
          <span className="font-bold text-emerald-900">
            {coreValues.eyebrow}
          </span>
        </div>

        <h2 className="text-3xl font-extrabold text-[#092c2b]">
          {coreValues.title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-700 sm:text-base">
          {coreValues.description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {coreValues.values.map((value) => {
          const Icon = value.icon;

          return (
            <div
              key={value.title}
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e1ecd8] text-emerald-900">
                <Icon size={28} strokeWidth={2.3} />
              </div>

              <p className="mt-3 text-sm font-medium leading-5 text-[#092c2b]">
                {value.title}
                <br />
                {value.secondLine}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
