import { Send } from "lucide-react";
import { contactHero } from "../../data/Contact";

export default function ContactHero() {
  return (
    <section
      className="relative flex min-h-[260px] items-center overflow-hidden bg-cover bg-center sm:min-h-[300px] lg:min-h-[340px]"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(4,45,32,.92), rgba(4,45,32,.55), rgba(4,45,32,.05)), url(${contactHero.image})`,
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
        <div className="max-w-xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Send size={16} className="text-amber-400" />
            {contactHero.badge}
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {contactHero.title}
            <span className="block text-amber-400">
              {contactHero.highlight}
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
            {contactHero.description}
          </p>
        </div>
      </div>

      {/* Bottom Curve */}
      <div className="absolute -bottom-1 left-0 h-8 w-full rounded-t-[50%] bg-[#faf9f1] sm:h-12" />
    </section>
  );
}