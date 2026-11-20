
import { useState } from "react";
import MainLayout from "../Components/layout/MainLayout";

import TravelGuidesHero from "../Components/TravelGuidesPage/TravelGuidesHero";
import FeaturedGuide from "../Components/TravelGuidesPage/FeaturedGuide";
import GuideCategories from "../Components/TravelGuidesPage/GuideCategories";
import PopularGuides from "../Components/TravelGuidesPage/PopularGuides";
import LatestArticles from "../Components/TravelGuidesPage/LatestArticles";
import Newsletter from "../Components/TravelGuidesPage/Newsletter";

export default function TravelGuides() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <MainLayout>
      <main className="min-h-screen bg-[#faf9f1]">
        <TravelGuidesHero />

        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <FeaturedGuide />

          <GuideCategories
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <PopularGuides selectedCategory={selectedCategory} />

          <LatestArticles />

          <Newsletter />
        </div>
      </main>
    </MainLayout>
  );
}
