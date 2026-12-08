
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { travelRecommendation } from "../../data/Dashboard";

function TravelRecommendation() {
  return (
    <section className="relative min-h-[220px] overflow-hidden rounded-2xl sm:min-h-[240px]">

      <img
        src={travelRecommendation.image}
        alt={travelRecommendation.title}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

      <div className="relative z-10 flex min-h-[220px] max-w-[340px] flex-col items-start justify-center p-5 text-white sm:min-h-[240px] sm:p-6">

        <p className="flex items-center gap-2 text-sm font-bold text-[#FFE58A]">
          <Star size={19} fill="#F4C56A" />
          {travelRecommendation.category}
        </p>

        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          {travelRecommendation.title}
        </h2>

        <p className="mt-2 text-sm font-medium leading-relaxed text-white/95">
          {travelRecommendation.description}
        </p>

        <Link
          to={travelRecommendation.link}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#06442F] transition hover:bg-[#F4C56A]"
        >
          {travelRecommendation.buttonText}
          <ArrowRight size={17} />
        </Link>

      </div>
    </section>
  );
}

export default TravelRecommendation;
