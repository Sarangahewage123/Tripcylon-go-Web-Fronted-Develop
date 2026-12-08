
import MainLayout from "../Components/layout/MainLayout";

import HeroSection from "../Components/HomePage/HeroSection";
import SearchPanel from "../Components/HomePage/SearchPanel";
import PopularDestinations from "../Components/HomePage/PopularDestinations";
import ExperiencesSection from "../Components/HomePage/ExperiencesSection";
import TripPlanningSection from "../Components/HomePage/TripPlanningSection";
import TravelGuidesSection from "../Components/HomePage/TravelGuidesSection";
import WhyTripCylonSection from "../Components/HomePage/WhyTripCylonSection";

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <SearchPanel />
      <PopularDestinations />
      <ExperiencesSection />
      <TripPlanningSection />
      <TravelGuidesSection />
      <WhyTripCylonSection />
    </MainLayout>
  );
}
