import MainLayout from "../Components/layout/MainLayout";

import ContactHero from "../Components/ContactPage/ContactHero";
import ContactInformation from "../Components/ContactPage/ContactInformation";
import ContactForm from "../Components/ContactPage/ContactForm";
import WhyContactUs from "../Components/ContactPage/WhyContactUs";
import TravelHelpCard from "../Components/ContactPage/TravelHelpCard";
import ContactFAQ from "../Components/ContactPage/ContactFAQ";
import ContactNewsletter from "../Components/ContactPage/ContactNewsletter";
import ContactCTA from "../Components/ContactPage/ContactCTA";

export default function Contact() {
  return (
    <MainLayout>
      <main className="min-h-screen overflow-hidden bg-[#faf9f1]">
        {/* Hero */}
        <ContactHero />

        {/* Main Contact Content */}
        <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Left Column */}
            <div className="space-y-8">
              <ContactInformation />
              <WhyContactUs />
              <ContactFAQ />
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <ContactForm />
              <TravelHelpCard />
              <ContactNewsletter />
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <ContactCTA />
      </main>
    </MainLayout>
  );
}