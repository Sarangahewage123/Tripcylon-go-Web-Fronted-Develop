import { whyContactUs } from "../../data/Contact";

export default function WhyContactUs() {
  return (
    <section className="py-2">
      <h2 className="text-2xl font-bold text-[#123b36] sm:text-3xl">
        {whyContactUs.title}
      </h2>

      <p className="mt-2 text-sm text-gray-600">
        {whyContactUs.subtitle}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {whyContactUs.benefits.map((benefit, index) => {
          const Icon = benefit.icon;

          return (
            <div
              key={index}
              className="flex flex-col items-center border-[#d8dfd1] text-center lg:border-r last:border-r-0"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e2eadb] text-[#174b37] transition hover:scale-110">
                <Icon size={26} fill="currentColor" />
              </div>

              <h3 className="mt-3 text-sm font-bold text-[#172f35]">
                {benefit.title}
              </h3>

              <p className="mt-1 text-xs text-gray-600">
                {benefit.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}