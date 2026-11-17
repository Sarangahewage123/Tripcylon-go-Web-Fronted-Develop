
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";

import { travelGuidesDetails } from "../../data/TravelGuideDetails";

export default function RelatedGuides({ guide }) {
  const relatedGuides = Object.values(travelGuidesDetails)
    .filter((item) => item.slug !== guide?.slug)
    .slice(0, 3);

  if (relatedGuides.length === 0) return null;

  return (
    <section className="py-10">

      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-sm font-semibold text-green-700 mb-2">
            KEEP EXPLORING
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Related Travel Guides
          </h2>

          <p className="text-gray-500 mt-2">
            Discover more places and travel inspiration.
          </p>
        </div>

        <Link
          to="/travel-guides"
          className="inline-flex items-center gap-2 text-green-700 font-semibold hover:gap-3 transition-all"
        >
          View All Guides
          <ArrowRight size={18} />
        </Link>
      </div>

      {/* Related Guides */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {relatedGuides.map((relatedGuide) => (
          <Link
            to={`/travel-guides/${relatedGuide.slug}`}
            key={relatedGuide.slug}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
          >

            {/* Image */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={relatedGuide.hero.image}
                alt={relatedGuide.hero.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              <span className="absolute top-4 left-4 bg-white/95 text-green-800 text-xs font-semibold px-3 py-2 rounded-full">
                {relatedGuide.hero.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                {relatedGuide.hero.title}
              </h3>

              <div className="flex items-center gap-2 text-sm text-gray-500 mt-4">
                <Clock size={16} />
                {relatedGuide.hero.readTime}
              </div>
            </div>

          </Link>
        ))}

      </div>
    </section>
  );
}
