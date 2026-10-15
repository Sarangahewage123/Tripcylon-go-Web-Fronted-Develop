
export default function DestinationQuickInfo({ items }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-5 lg:px-8">
      <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-gray-200 bg-white/70 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex gap-4 p-4 sm:p-5 ${
                index !== 0 ? "lg:border-l lg:border-gray-200" : ""
              }`}
            >
              <Icon size={27} className="shrink-0 text-emerald-800" />

              <div className="min-w-0">
                <h3 className="text-xs font-semibold text-gray-700">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm font-medium text-emerald-950">
                  {item.value}
                </p>

                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-xs text-emerald-800 underline underline-offset-2"
                  >
                    {item.note}
                  </a>
                ) : (
                  <p className="mt-1 text-xs text-gray-500">{item.note}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
