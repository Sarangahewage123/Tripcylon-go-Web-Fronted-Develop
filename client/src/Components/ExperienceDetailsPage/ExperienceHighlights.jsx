export default function ExperienceHighlights({ experience }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-[#064333]">
        Highlights & What to Expect
      </h2>

      <div className="mt-5 grid grid-cols-2 gap-5 md:grid-cols-4">
        {experience.highlights.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="border-r border-slate-200 pr-3 last:border-0">
              <Icon size={31} className="mb-3 text-[#07523e]" />

              <h3 className="text-sm font-bold text-[#064333]">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}