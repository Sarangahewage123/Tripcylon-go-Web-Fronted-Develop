import {
  Compass,
  MapPin,
  CalendarDays,
  Star,
  Heart,
  Leaf,
  Globe,
  Handshake,
  Target,
  Eye,
} from "lucide-react";

// Image Imports
import aboutHeroImage from "../assets/AboutUsPage/about-hero.jpeg";
import whoWeAreBeach from "../assets/AboutUsPage/about-1.jpeg";
import whoWeAreNature from "../assets/AboutUsPage/about-2.jpeg";
import whoWeAreCulture from "../assets/AboutUsPage/about-3.jpeg";
import ourStoryImage from "../assets/AboutUsPage/about-content-1.jpeg";
import whyChooseUsImage from "../assets/AboutUsPage/about-content-2.jpeg";

// Hero Section
export const aboutHero = {
  badge: "About Us",
  title: "Discover the Story",
  highlight: "Behind TripCylon Go",
  description:
    "Your trusted travel companion to explore the beauty, culture and adventure of Sri Lanka.",
  image: aboutHeroImage,
};

// Who We Are Section
export const whoWeAre = {
  eyebrow: "Who We Are",
  title: "We're more than just a travel platform",
  description:
    "TripCylon Go is a Sri Lankan travel platform designed to help you explore the island like never before. From breathtaking destinations to unforgettable experiences, we bring together everything you need for the perfect journey.",
  button: "Explore Destinations",
  link: "/destinations",
  images: [
    {
      src: whoWeAreBeach,
      alt: "Beautiful tropical beach",
    },
    {
      src: whoWeAreNature,
      alt: "Green natural landscape",
    },
    {
      src: whoWeAreCulture,
      alt: "Historic cultural architecture",
    },
  ],
};

// Our Story Section
export const ourStory = {
  eyebrow: "Our Story",
  title: "A journey inspired by Sri Lanka",
  description:
    "TripCylon Go was born from a simple idea – to make travel in Sri Lanka easier, smarter and more inspiring. We noticed how travellers often struggle to find the right information, plan their trips efficiently, and discover hidden gems. So, we created TripCylon Go – your all-in-one travel guide and planning companion.",
  image: ourStoryImage,
  imageAlt: "A traveller exploring a beautiful mountain landscape",
};

// Mission & Vision Section
export const missionVision = {
  eyebrow: "Our Mission & Vision",
  title: "Travel Better. Explore More.",
  description:
    "Our mission is to connect travellers with the best of Sri Lanka through accurate information, helpful tools and inspiring content.",
  visionDescription:
    "Our vision is to become the leading travel platform in Sri Lanka, inspiring millions to explore our beautiful island.",
  cards: [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To make travel in Sri Lanka simple, enjoyable and memorable for everyone.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To inspire a world of travellers to experience the wonders of Sri Lanka.",
    },
  ],
};

// Why Choose Us Section
export const whyChooseUs = {
  title: "Why Choose TripCylon Go?",
  subtitle: "Your perfect travel partner in Sri Lanka.",
  image: whyChooseUsImage,
  benefits: [
    {
      icon: Compass,
      title: "Expert Travel",
      secondLine: "Guides",
    },
    {
      icon: MapPin,
      title: "Curated",
      secondLine: "Destinations",
    },
    {
      icon: CalendarDays,
      title: "Smart Trip",
      secondLine: "Planner",
    },
    {
      icon: Star,
      title: "Personalized",
      secondLine: "Experience",
    },
    {
      icon: Heart,
      title: "Trusted by",
      secondLine: "Travellers",
    },
  ],
};

// Core Values Section
export const coreValues = {
  eyebrow: "Our Core Values",
  title: "Guiding our journey",
  description:
    "These values drive us to create a better travel experience for every explorer who visits TripCylon Go.",
  values: [
    {
      icon: Leaf,
      title: "Explore",
      secondLine: "Responsibly",
    },
    {
      icon: Globe,
      title: "Celebrate",
      secondLine: "Our Culture",
    },
    {
      icon: Handshake,
      title: "Travel",
      secondLine: "Together",
    },
    {
      icon: Heart,
      title: "Make a",
      secondLine: "Positive Impact",
    },
  ],
};

// About CTA Section
export const aboutCTA = {
  title: "Explore Sri Lanka with",
  highlight: "TripCylon Go",
  description:
    "Start your journey today and discover the island like never before.",
  button: "Plan Your Trip",
  link: "/trip-planner",
};