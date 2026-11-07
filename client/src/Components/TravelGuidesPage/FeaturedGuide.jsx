
import { Link } from "react-router-dom";
import { MapPin, Clock, CalendarDays, ArrowRight, Star } from "lucide-react";
import { travelGuidesContent } from "../../data/TravelGuides";

export default function FeaturedGuide() {
  const guide = travelGuidesContent.featured;

  return (
    <section className="py-5">
      <div className="grid overflow-hidden rounded-2xl border border-[#e9e4d6] bg-[#faf8ef] shadow-sm md:grid-cols-2">
        <div className="relative min-h-[210px] p-3 sm:p-4">
          <img
            src={guide.image}
            alt={guide.title}
            className="h-full min-h-[210px] w-full rounded-xl object-cover"
          />

          <span className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-emerald-800 px-3 py-2 text-xs font-semibold text-white">
            <Star size={15} fill="currentColor" />
            {guide.badge}
          </span>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
            <MapPin size={17} fill="currentColor" />
            {guide.location}
          </p>

          <h2 className="mt-3 text-2xl font-bold leading-tight text-emerald-950 sm:text-3xl">
            {guide.title}
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            {guide.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-5 text-xs text-gray-600">
            <span className="flex items-center gap-2">
              <Clock size={15} />
              {guide.readTime}
            </span>

            <span className="flex items-center gap-2">
              <CalendarDays size={15} />
              {guide.date}
            </span>
          </div>

          <Link
            to={guide.link}
            className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Read Full Guide
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
