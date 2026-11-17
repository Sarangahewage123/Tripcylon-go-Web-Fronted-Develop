
import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";

export default function TravelCTA({ guide }) {
  const cta = guide?.cta;

  if (!cta) return null;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-green-900 px-6 py-12 md:px-12 md:py-16 text-center">

      {/* Decorative Background */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-green-700/40 blur-3xl" />

      <div className="absolute -bottom-24 -left-20 w-64 h-64 rounded-full bg-yellow-500/10 blur-3xl" />

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-white/10 text-yellow-300 flex items-center justify-center mx-auto mb-5">
          <Compass size={30} />
        </div>

        {/* Title */}
        <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight">
          {cta.title}
        </h2>

        {/* Description */}
        <p className="text-green-100 mt-4 leading-relaxed">
          {cta.description}
        </p>

        {/* CTA Button */}
        <Link
          to={cta.link}
          className="inline-flex items-center justify-center gap-2 mt-8 px-7 py-3.5 rounded-xl bg-yellow-400 text-green-950 font-bold hover:bg-yellow-300 transition-colors"
        >
          {cta.button}
          <ArrowRight size={19} />
        </Link>

      </div>
    </section>
  );
}
