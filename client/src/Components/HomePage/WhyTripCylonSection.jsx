
import { homeContent } from "../../data/Home";

export default function WhyTripCylonSection() {
  const { whyUs } = homeContent;

  return (
    <section className="overflow-hidden bg-[#f0f4eb] py-14 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.4fr_0.8fr] lg:px-8">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            <span className="h-0.5 w-5 bg-emerald-700" />
            {whyUs.eyebrow}
          </p>

          <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-950">
            {whyUs.title}
          </h2>

          <div className="mt-8 grid gap-7 sm:grid-cols-3">
            {whyUs.features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-800 text-white shadow-md">
                    <Icon size={22} />
                  </span>

                  <h3 className="mt-4 font-bold text-emerald-950">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85"
            alt="Tropical beach representing Sri Lankan travel"
            loading="lazy"
            className="h-64 w-full rounded-2xl object-cover sm:h-80"
          />
          <p className="mt-3 text-right font-serif text-lg italic text-emerald-900">
            More Than Just a Trip ♡
          </p>
        </div>
      </div>
    </section>
  );
}
