
import { useState } from "react";
import { useParams, Link } from "react-router-dom";

import MainLayout from "../Components/layout/MainLayout";

import ExperienceDetailsHero from "../Components/ExperienceDetailsPage/ExperienceDetailsHero";
import ExperienceQuickInfo from "../Components/ExperienceDetailsPage/ExperienceQuickInfo";
import ExperienceOverview from "../Components/ExperienceDetailsPage/ExperienceOverview";
import ExperienceGallery from "../Components/ExperienceDetailsPage/ExperienceGallery";
import ExperienceHighlights from "../Components/ExperienceDetailsPage/ExperienceHighlights";
import ExperienceInfoCards from "../Components/ExperienceDetailsPage/ExperienceInfoCards";
import ExperienceLocation from "../Components/ExperienceDetailsPage/ExperienceLocation";
import ExperienceTripCTA from "../Components/ExperienceDetailsPage/ExperienceTripCTA";
import RelatedExperiences from "../Components/ExperienceDetailsPage/RelatedExperiences";

import {
  getExperienceById,
  getRelatedExperiences,
} from "../data/ExperienceDetailes";

export default function ExperienceDetailes() {
  const { experienceId } = useParams();

  const experience = getExperienceById(experienceId);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("tripcylon-experience-favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  const isFavorite = experience
    ? favorites.includes(experience.id)
    : false;

  function toggleFavorite(id) {
    setFavorites((currentFavorites) => {
      const updatedFavorites = currentFavorites.includes(id)
        ? currentFavorites.filter((item) => item !== id)
        : [...currentFavorites, id];

      try {
        localStorage.setItem(
          "tripcylon-experience-favorites",
          JSON.stringify(updatedFavorites)
        );
      } catch {
        // Favorites remain available in component state.
      }

      return updatedFavorites;
    });
  }

  function addToMyTrip() {
    alert(`${experience.title} is ready to be added to your trip!`);
  }

  if (!experience) {
    return (
      <MainLayout>
        <main className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
          <h1 className="text-3xl font-bold text-[#064333]">
            Experience Not Found
          </h1>

          <p className="mt-3 text-slate-600">
            Sorry, we couldn't find the experience you're looking for.
          </p>

          <Link
            to="/activities"
            className="mt-6 rounded-xl bg-[#064333] px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Explore Experiences
          </Link>
        </main>
      </MainLayout>
    );
  }

  const relatedExperiences = getRelatedExperiences(experience);

  return (
    <MainLayout>
      <div className="min-h-screen bg-[#f8f7ef]">
        <main>
          <ExperienceDetailsHero
            experience={experience}
            isFavorite={isFavorite}
            onToggleFavorite={() => toggleFavorite(experience.id)}
            onAddToTrip={addToMyTrip}
          />

          <div className="mx-auto max-w-7xl px-5 pb-14 md:px-8">
            <ExperienceQuickInfo experience={experience} />

            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
              <div>
                <ExperienceOverview experience={experience} />
                <ExperienceHighlights experience={experience} />
              </div>

              <ExperienceGallery experience={experience} />
            </div>

            <ExperienceInfoCards experience={experience} />

            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_300px]">
              <ExperienceLocation experience={experience} />

              <ExperienceTripCTA
                experience={experience}
                isFavorite={isFavorite}
                onToggleFavorite={() => toggleFavorite(experience.id)}
                onAddToTrip={addToMyTrip}
              />
            </div>

            <RelatedExperiences
              experiences={relatedExperiences}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        </main>
      </div>
    </MainLayout>
  );
}
