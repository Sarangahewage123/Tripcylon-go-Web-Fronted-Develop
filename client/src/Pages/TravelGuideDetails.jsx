
import { Link, useParams } from "react-router-dom";

import { getTravelGuideBySlug } from "../data/TravelGuideDetails";

import GuideDetailsHero from "../Components/TravelGuideDetails/GuideDetailsHero";
import GuideArticle from "../Components/TravelGuideDetails/GuideArticle";
import GuideTableOfContents from "../Components/TravelGuideDetails/GuideTableOfContents";
import GuideQuickInfo from "../Components/TravelGuideDetails/GuideQuickInfo";
import GuideAuthorRecommendation from "../Components/TravelGuideDetails/GuideAuthorRecommendation";
import RelatedGuides from "../Components/TravelGuideDetails/RelatedGuides";
import GuideActions from "../Components/TravelGuideDetails/GuideActions";
import TravelCTA from "../Components/TravelGuideDetails/TravelCTA";

export default function TravelGuideDetails() {
  const { slug } = useParams();

  const guide = getTravelGuideBySlug(slug);

  // Invalid guide URL
  if (!guide) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 px-5">
        <div className="max-w-lg text-center">

          <h1 className="text-6xl font-bold text-blue-900 mb-4">
            404
          </h1>

          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Travel Guide Not Found
          </h2>

          <p className="text-gray-600 mb-7">
            Sorry, we couldn't find the travel guide you are looking for.
          </p>

          <Link
            to="/travel-guides"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Back to Travel Guides
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <GuideDetailsHero guide={guide} />

      {/* Article and Sidebar */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 py-12">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">

          {/* Main Article */}
          <div className="lg:col-span-8 min-w-0">

            <GuideArticle guide={guide} />

            {/* Author Recommendation */}
            <div className="mt-10">
              <GuideAuthorRecommendation guide={guide} />
            </div>

            {/* Article Actions */}
            <div className="mt-8">
              <GuideActions
                key={guide.slug}
                guideId={guide.slug}
                guide={guide}
              />
            </div>

          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">

            <div className="lg:sticky lg:top-24 space-y-6">

              <GuideTableOfContents
                key={guide.slug}
                guide={guide}
              />

              <GuideQuickInfo guide={guide} />

            </div>

          </aside>

        </div>

        {/* Related Guides */}
        <div className="mt-16">
          <RelatedGuides guide={guide} />
        </div>

        {/* Bottom CTA */}
        <div className="mt-12">
          <TravelCTA guide={guide} />
        </div>

      </div>

    </main>
  );
}
