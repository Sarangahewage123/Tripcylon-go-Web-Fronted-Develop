
import { missionVision } from "../../data/About";

export default function MissionVision() {
  return (
    <section className="grid gap-8 py-12 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-emerald-800" />
          <span className="font-bold text-emerald-900">
            {missionVision.eyebrow}
          </span>
        </div>

        <h2 className="text-3xl font-extrabold text-[#092c2b] sm:text-4xl">
          {missionVision.title}
        </h2>

        <p className="mt-4 text-base leading-7 text-slate-700">
          {missionVision.description}
        </p>

        <p className="mt-3 text-base leading-7 text-slate-700">
          {missionVision.visionDescription}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {missionVision.cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="flex min-h-[190px] flex-col items-center justify-center rounded-2xl border border-[#dce8d0] bg-[#e9f0df] p-6 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon
                size={38}
                strokeWidth={2.4}
                className="mb-4 text-emerald-900"
              />

              <h3 className="text-xl font-bold text-emerald-950">
                {card.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-700">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
