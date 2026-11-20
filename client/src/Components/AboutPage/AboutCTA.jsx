
import { Link } from "react-router-dom";
import { ArrowRight, Send } from "lucide-react";
import { aboutCTA } from "../../data/About";

export default function AboutCTA() {
  return (
    <section className="px-4 pb-5 pt-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl bg-gradient-to-r from-[#075638] via-[#064b32] to-[#063b2b] px-6 py-8 text-center text-white sm:px-10 lg:flex-row lg:px-14 lg:text-left">
        <div className="pointer-events-none absolute -left-8 -top-12 h-36 w-36 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-16 right-10 h-40 w-40 rounded-full border border-white/10" />

        <div className="relative z-10">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            {aboutCTA.title}{" "}
            <span className="text-[#ffbd38]">
              {aboutCTA.highlight}
            </span>
          </h2>

          <p className="mt-2 text-sm text-white/90 sm:text-base">
            {aboutCTA.description}
          </p>
        </div>

        <Link
          to={aboutCTA.link}
          className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#ffbd38] px-7 py-3.5 font-bold text-emerald-950 transition hover:-translate-y-1 hover:bg-[#ffc94f] hover:shadow-lg"
        >
          <Send size={17} />
          {aboutCTA.button}
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
