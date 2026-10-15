
export default function DestinationOverview({ overview }) {
  return (
    <section className="grid gap-7 lg:grid-cols-2 lg:items-center">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
          — About This Destination
        </p>

        <h2 className="mt-2 font-serif text-2xl font-bold text-emerald-950">
          {overview.title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          {overview.description}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {overview.features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="min-w-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-800 text-white">
                  <Icon size={17} />
                </span>

                <h3 className="mt-2 text-xs font-bold text-emerald-950">
                  {feature.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <img
        src={overview.image}
        alt={overview.title}
        loading="lazy"
        className="h-64 w-full rounded-xl object-cover sm:h-72"
      />
    </section>
  );
}
