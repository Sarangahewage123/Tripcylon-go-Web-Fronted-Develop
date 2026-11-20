
import { whyChooseUs } from "../../data/About";

export default function WhyChooseUs() {
  return (
    <section className="py-10">
      <div className="mb-7">
        <h2 className="text-2xl font-extrabold text-emerald-950 sm:text-3xl">
          {whyChooseUs.title}
        </h2>

        <p className="mt-2 text-sm text-slate-700 sm:text-base">
          {whyChooseUs.subtitle}
        </p>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
          {whyChooseUs.benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="flex flex-col items-center px-2 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e1ecd8] text-emerald-900 transition duration-300 hover:scale-110 hover:bg-[#d2e5c8]">
                  <Icon size={29} strokeWidth={2.3} />
                </div>

                <p className="mt-3 text-sm font-medium leading-5 text-[#092c2b]">
                  {benefit.title}
                  <br />
                  {benefit.secondLine}
                </p>
              </div>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-3xl">
          <img
            src={whyChooseUs.image}
            alt="Beautiful tropical destination"
            className="h-52 w-full object-cover sm:h-64 lg:h-56"
          />
        </div>
      </div>
    </section>
  );
}
