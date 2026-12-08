import { CheckCircle, ShoppingBag, ShieldCheck, Check } from "lucide-react";

export default function ExperienceInfoCards({ experience }) {
  const cards = [
    {
      title: "What's Included",
      icon: CheckCircle,
      items: experience.included,
      style: "bg-[#e5f0e7]",
    },
    {
      title: "What to Bring",
      icon: ShoppingBag,
      items: experience.bring,
      style: "bg-[#f2eedf]",
    },
    {
      title: "Safety Guidelines",
      icon: ShieldCheck,
      items: experience.safety,
      style: "bg-[#e4edf0]",
    },
  ];

  return (
    <section className="mt-8 grid gap-4 md:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`rounded-2xl p-5 ${card.style}`}
          >
            <div className="mb-4 flex items-center gap-3">
              <Icon size={21} className="text-[#07523e]" />
              <h3 className="text-sm font-bold text-[#064333]">
                {card.title}
              </h3>
            </div>

            <ul className="space-y-2">
              {card.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-slate-700"
                >
                  <Check size={15} className="shrink-0 text-[#07523e]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}