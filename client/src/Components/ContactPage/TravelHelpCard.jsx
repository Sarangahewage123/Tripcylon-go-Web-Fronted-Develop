import { Headset, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { travelHelpCard } from "../../data/Contact";

export default function TravelHelpCard() {
  return (
    <section
      className="relative flex min-h-[190px] items-center overflow-hidden rounded-2xl bg-cover bg-center p-6 shadow-sm sm:p-8"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(255,255,255,.05), rgba(250,249,241,.95) 55%), url(${travelHelpCard.image})`,
      }}
    >
      <div className="ml-auto max-w-[230px] text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#174b37] text-white">
          <Headset size={27} />
        </div>

        <h2 className="mt-2 text-xl font-bold text-[#123b36]">
          {travelHelpCard.title}
        </h2>

        <p className="mt-2 text-sm text-gray-700">
          {travelHelpCard.description}
        </p>

        <Link
          to={travelHelpCard.link}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#174b37] px-4 py-2 text-xs font-semibold text-[#174b37] transition hover:bg-[#174b37] hover:text-white"
        >
          {travelHelpCard.button}
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}