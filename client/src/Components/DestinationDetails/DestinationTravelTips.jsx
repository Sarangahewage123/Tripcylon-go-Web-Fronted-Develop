
import { ShieldCheck } from "lucide-react";

export default function DestinationTravelTips({ tips }) {
  return (
    <section className="rounded-xl bg-[#edf4ed] p-4 sm:p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
        — Travel Tips
      </p>

      <h2 className="mt-2 font-serif text-xl font-bold text-emerald-950">
        Useful Information
      </h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {tips.map((tip) => {
          const Icon = tip.icon || ShieldCheck;

          return (
            <article
              key={tip.title}
              className="flex items-start gap-3 rounded-lg bg-white/75 p-3"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-800/10 text-emerald-800">
                <Icon size={19} />
              </span>

              <div>
                <h3 className="text-xs font-semibold text-emerald-950">
                  {tip.title}
                </h3>
                <p className="mt-1 text-[11px] leading-4 text-gray-500">
                  {tip.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
