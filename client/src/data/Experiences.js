
import {
  PawPrint,
  Waves,
  Mountain,
  Landmark,
  Utensils,
  Leaf,
  MapPin,
  Clock,
  Wallet,
  Search,
  SlidersHorizontal,
  ArrowRight,
  Heart,
  Compass,
} from "lucide-react";

import heroImage from "../assets/ExperiencesPage/experiences-hero.jpg";
import wildlifeImage from "../assets/ExperiencesPage/wildlife-safari.jpg";
import beachImage from "../assets/ExperiencesPage/beach-water.jpg";
import hikingImage from "../assets/ExperiencesPage/adventure-hiking.jpg";
import cultureImage from "../assets/ExperiencesPage/culture-heritage.jpg";
import foodImage from "../assets/ExperiencesPage/food-local-life.jpg";
import teaImage from "../assets/ExperiencesPage/tea-nature.jpg";
import whaleImage from "../assets/ExperiencesPage/whale-watching.jpg";
import safariImage from "../assets/ExperiencesPage/udawalawe-safari.jpg";
import peakImage from "../assets/ExperiencesPage/little-adams-peak.jpg";
import sigiriyaImage from "../assets/ExperiencesPage/sigiriya.jpg";
import cookingImage from "../assets/ExperiencesPage/cooking-class.jpg";
import plantationImage from "../assets/ExperiencesPage/tea-plantation.jpg";
import journeyImage from "../assets/ExperiencesPage/journey-banner.jpg";

export const experiencesContent = {
  hero: {
    eyebrow: "EXPERIENCES IN SRI LANKA",
    title: "Find Your Kind of Adventure",
    description:
      "Discover unforgettable experiences, from misty mountain hikes and wildlife safaris to golden beaches and authentic Sri Lankan culture.",
    primaryButton: "Explore Experiences",
    secondaryButton: "Plan Your Trip",
    image: heroImage,
  },

  categoriesSection: {
    title: "Browse by Category",
    description:
      "Choose from a variety of experiences that match your travel style.",
  },

  popularSection: {
    title: "Popular Experiences",
    description:
      "Handpicked experiences you shouldn't miss in Sri Lanka.",
    backgroundImage: whaleImage,
    searchPlaceholder: "Search experiences...",
    clearFilters: "Clear Filters",
    emptyTitle: "No experiences found",
    emptyDescription:
      "Try another search term or change your filters.",
  },

  cta: {
    eyebrow: "MAKE YOUR JOURNEY UNIQUE",
    title: "Make Your Sri Lankan Journey Unforgettable",
    description:
      "Combine your favorite experiences and destinations to create a journey that matches your travel style.",
    button: "Build My Trip",
    image: journeyImage,
  },

  labels: {
    viewExperience: "View Experience",
    location: "Location",
    duration: "Duration",
    price: "From",
    estimated: "(est.)",
    sortBy: "Sort by",
    category: "Category",
    allCategories: "All Categories",
    allLocations: "All Locations",
    allDurations: "All Durations",
    popularity: "Popularity",
    priceLow: "Price: Low to High",
    priceHigh: "Price: High to Low",
    durationShort: "Shortest First",
    durationLong: "Longest First",
  },

  categories: [
    {
      id: "wildlife",
      name: "Wildlife & Safaris",
      icon: PawPrint,
      image: wildlifeImage,
    },
    {
      id: "beach",
      name: "Beach & Water",
      icon: Waves,
      image: beachImage,
    },
    {
      id: "adventure",
      name: "Adventure & Hiking",
      icon: Mountain,
      image: hikingImage,
    },
    {
      id: "culture",
      name: "Culture & Heritage",
      icon: Landmark,
      image: cultureImage,
    },
    {
      id: "food",
      name: "Food & Local Life",
      icon: Utensils,
      image: foodImage,
    },
    {
      id: "nature",
      name: "Tea & Nature",
      icon: Leaf,
      image: teaImage,
    },
  ],

  experiences: [
    {
      id: "whale-watching-mirissa",
      title: "Whale Watching in Mirissa",
      category: "wildlife",
      categoryName: "Wildlife & Safaris",
      image: whaleImage,
      location: "Mirissa, Southern Province",
      duration: 4,
      durationLabel: "3–4 hours",
      price: 35,
      description:
        "Head out to sea for a chance to observe whales and dolphins in their natural environment.",
      popularity: 100,
      destination: "Mirissa",
    },
    {
      id: "udawalawe-safari",
      title: "Safari Adventure in Udawalawe",
      category: "wildlife",
      categoryName: "Wildlife & Safaris",
      image: safariImage,
      location: "Udawalawe National Park",
      duration: 5,
      durationLabel: "4–6 hours",
      price: 40,
      description:
        "Explore Sri Lanka's wildlife and discover elephants in their natural habitat.",
      popularity: 98,
      destination: "Udawalawe",
    },
    {
      id: "little-adams-peak",
      title: "Sunrise Hike at Little Adam's Peak",
      category: "adventure",
      categoryName: "Adventure & Hiking",
      image: peakImage,
      location: "Ella, Uva Province",
      duration: 3,
      durationLabel: "2–3 hours",
      price: 15,
      description:
        "Enjoy a rewarding morning hike with beautiful views across Ella's green mountains.",
      popularity: 95,
      destination: "Ella",
    },
    {
      id: "sigiriya-rock-fortress",
      title: "Explore Sigiriya Rock Fortress",
      category: "culture",
      categoryName: "Culture & Heritage",
      image: sigiriyaImage,
      location: "Sigiriya, Central Province",
      duration: 4,
      durationLabel: "3–5 hours",
      price: 25,
      description:
        "Discover an ancient rock fortress, fascinating history and panoramic views.",
      popularity: 94,
      destination: "Sigiriya",
    },
    {
      id: "sri-lankan-cooking",
      title: "Traditional Sri Lankan Cooking Class",
      category: "food",
      categoryName: "Food & Local Life",
      image: cookingImage,
      location: "Kandy, Central Province",
      duration: 3,
      durationLabel: "3–4 hours",
      price: 30,
      description:
        "Learn to prepare traditional Sri Lankan dishes and explore local flavours.",
      popularity: 90,
      destination: "Kandy",
    },
    {
      id: "nuwara-eliya-tea",
      title: "Tea Plantation Experience in Nuwara Eliya",
      category: "nature",
      categoryName: "Tea & Nature",
      image: plantationImage,
      location: "Nuwara Eliya, Central Province",
      duration: 3,
      durationLabel: "2–3 hours",
      price: 20,
      description:
        "Walk through lush tea estates and learn how Sri Lankan tea is produced.",
      popularity: 88,
      destination: "Nuwara Eliya",
    },
  ],

  filterOptions: {
    durations: [
      { label: "All Durations", value: "all" },
      { label: "Under 3 hours", value: "short" },
      { label: "3–5 hours", value: "medium" },
      { label: "5+ hours", value: "long" },
    ],

    sortOptions: [
      { label: "Popularity", value: "popularity" },
      { label: "Price: Low to High", value: "price-low" },
      { label: "Price: High to Low", value: "price-high" },
      { label: "Shortest First", value: "duration-short" },
      { label: "Longest First", value: "duration-long" },
    ],
  },

  icons: {
    MapPin,
    Clock,
    Wallet,
    Search,
    SlidersHorizontal,
    ArrowRight,
    Heart,
    Compass,
  },
};
