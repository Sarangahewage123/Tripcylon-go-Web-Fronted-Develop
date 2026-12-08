
import MainLayout from "../Components/layout/MainLayout";

import AboutHero from "../Components/AboutPage/AboutHero";
import WhoWeAre from "../Components/AboutPage/WhoWeAre";
import OurStory from "../Components/AboutPage/OurStory";
import MissionVision from "../Components/AboutPage/MissionVision";
import WhyChooseUs from "../Components/AboutPage/WhyChooseUs";
import CoreValues from "../Components/AboutPage/CoreValues";
import AboutCTA from "../Components/AboutPage/AboutCTA";

export default function About() {
  return (
    <MainLayout>
      <main className="min-h-screen overflow-hidden bg-[#faf9f1]">
        <AboutHero />

        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <WhoWeAre />
          <OurStory />
          <MissionVision />
          <WhyChooseUs />
          <CoreValues />
        </div>

        <AboutCTA />
      </main>
    </MainLayout>
  );
}
