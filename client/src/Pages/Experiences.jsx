
import { useState } from "react";

import MainLayout from "../components/layout/MainLayout";

import ExperiencesHero from "../Components/ExperiencesPage/ExperiencesHero";
import ExperienceCategories from "../Components/ExperiencesPage/ExperienceCategories";
import PopularExperiences from "../Components/ExperiencesPage/PopularExperiences";
import ExperienceCTA from "../Components/ExperiencesPage/ExperienceCTA";

export default function Experiences() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filterVersion, setFilterVersion] = useState(0);

  function handleSelectCategory(category) {
    setSelectedCategory(category);
    setFilterVersion((current) => current + 1);

    document.getElementById("popular-experiences")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <MainLayout>
      <main className="min-h-screen bg-[#fbfaf5]">
        <ExperiencesHero />

        <ExperienceCategories onSelectCategory={handleSelectCategory} />

        <PopularExperiences
          key={filterVersion}
          selectedCategory={selectedCategory}
        />

        <ExperienceCTA />
      </main>
    </MainLayout>
  );
}
