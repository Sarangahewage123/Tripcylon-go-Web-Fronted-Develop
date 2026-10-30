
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
  ArrowRight,
  Search,
  SlidersHorizontal,
  Heart,
  Compass,
  CalendarDays,
} from "lucide-react";

import heroImage from "../assets/ExperiencesPage/experiences-hero.png";
import whaleImage from "../assets/ExperiencesPage/whale-watching.jpeg";
import safariImage from "../assets/ExperiencesPage/elephants-safari.jpeg";
import hikingImage from "../assets/ExperiencesPage/adventure-category.jpeg";
import sigiriyaImage from "../assets/ExperiencesPage/sigiriya.jpeg";
import cookingImage from "../assets/ExperiencesPage/cooking-class.jpeg";
import teaImage from "../assets/ExperiencesPage/tea-category.jpeg";

import wildlifeCategoryImage from "../assets/ExperiencesPage/wildlife-category.jpeg";
import beachCategoryImage from "../assets/ExperiencesPage/beach-category.jpeg";
import adventureCategoryImage from "../assets/ExperiencesPage/hiking.jpeg";
import cultureCategoryImage from "../assets/ExperiencesPage/culture-category.jpeg";
import foodCategoryImage from "../assets/ExperiencesPage/food-category.jpeg";
import teaCategoryImage from "../assets/ExperiencesPage/tea-plantation.jpeg";
import tripPlanningImage from "../assets/ExperiencesPage/trip-planning.png";

export const experiencesContent = {
  hero: {
    eyebrow: "EXPERIENCES IN SRI LANKA",
    title: "Find Your Kind of Adventure",
    description:
      "Discover unforgettable experiences, from misty mountain hikes and wildlife safaris to golden beaches and authentic Sri Lankan culture.",
    image: heroImage,
    primaryButton: "Explore Experiences",
    secondaryButton: "Plan Your Trip",
  },

  categoriesSection: {
    title: "Browse by Category",
    description:
      "Choose from a variety of experiences that match your travel style.",
    categories: [
      {
        id: "wildlife",
        name: "Wildlife & Safaris",
        icon: PawPrint,
        image: wildlifeCategoryImage,
      },
      {
        id: "beach",
        name: "Beach & Water",
        icon: Waves,
        image: beachCategoryImage,
      },
      {
        id: "adventure",
        name: "Adventure & Hiking",
        icon: Mountain,
        image: adventureCategoryImage,
      },
      {
        id: "culture",
        name: "Culture & Heritage",
        icon: Landmark,
        image: cultureCategoryImage,
      },
      {
        id: "food",
        name: "Food & Local Life",
        icon: Utensils,
        image: foodCategoryImage,
      },
      {
        id: "nature",
        name: "Tea & Nature",
        icon: Leaf,
        image: teaCategoryImage,
      },
    ],
  },

  popularSection: {
    title: "Popular Experiences",
    description:
      "Handpicked experiences you shouldn't miss in Sri Lanka.",
    searchPlaceholder: "Search experiences...",
    clearFilters: "Clear Filters",
    emptyMessage:
      "No experiences match your filters. Try changing your search.",
    filters: {
      category: "Category",
      location: "Location",
      duration: "Duration",
      sort: "Sort by",
    },
  },

  filterOptions: {
    categories: [
      { value: "all", label: "All Categories" },
      { value: "wildlife", label: "Wildlife & Safaris" },
      { value: "beach", label: "Beach & Water" },
      { value: "adventure", label: "Adventure & Hiking" },
      { value: "culture", label: "Culture & Heritage" },
      { value: "food", label: "Food & Local Life" },
      { value: "nature", label: "Tea & Nature" },
    ],

    locations: [
      { value: "all", label: "All Locations" },
      { value: "mirissa", label: "Mirissa" },
      { value: "udawalawe", label: "Udawalawe" },
      { value: "ella", label: "Ella" },
      { value: "sigiriya", label: "Sigiriya" },
      { value: "kandy", label: "Kandy" },
      { value: "nuwara-eliya", label: "Nuwara Eliya" },
    ],

    durations: [
      { value: "all", label: "Any Duration" },
      { value: "short", label: "Under 3 hours" },
      { value: "medium", label: "3–5 hours" },
      { value: "long", label: "Over 5 hours" },
    ],

    sorting: [
      { value: "popular", label: "Popularity" },
      { value: "price-low", label: "Price: Low to High" },
      { value: "price-high", label: "Price: High to Low" },
      { value: "name", label: "Name: A–Z" },
    ],
  },

  experiences: [
    {
      id: "whale-watching-mirissa",
      title: "Whale Watching in Mirissa",
      category: "wildlife",
      categoryLabel: "Wildlife & Safaris",
      location: "Mirissa",
      region: "Southern Province",
      duration: "3–4 hours",
      durationHours: 3.5,
      durationGroup: "medium",
      price: 35,
      priceLKR: 10500,
      image: whaleImage,
      icon: Waves,
      popularity: 1,
      description:
        "Head out to sea for a memorable wildlife-watching experience.",
    },

    {
      id: "safari-udawalawe",
      title: "Safari Adventure in Udawalawe",
      category: "wildlife",
      categoryLabel: "Wildlife & Safaris",
      location: "Udawalawe National Park",
      region: "Sabaragamuwa Province",
      duration: "4–6 hours",
      durationHours: 5,
      durationGroup: "long",
      price: 40,
      priceLKR: 12000,
      image: safariImage,
      icon: PawPrint,
      popularity: 2,
      description:
        "Explore the national park and look for wild elephants and other wildlife.",
    },

    {
      id: "sunrise-little-adams-peak",
      title: "Sunrise Hike at Little Adam's Peak",
      category: "adventure",
      categoryLabel: "Adventure & Hiking",
      location: "Ella",
      region: "Uva Province",
      duration: "2–3 hours",
      durationHours: 2.5,
      durationGroup: "short",
      price: 15,
      priceLKR: 4500,
      image: hikingImage,
      icon: Mountain,
      popularity: 3,
      description:
        "Enjoy mountain trails and spectacular views around Ella.",
    },

    {
      id: "sigiriya-rock-fortress",
      title: "Explore Sigiriya Rock Fortress",
      category: "culture",
      categoryLabel: "Culture & Heritage",
      location: "Sigiriya",
      region: "Central Province",
      duration: "3–5 hours",
      durationHours: 4,
      durationGroup: "medium",
      price: 25,
      priceLKR: 7500,
      image: sigiriyaImage,
      icon: Landmark,
      popularity: 4,
      description:
        "Discover Sri Lanka's famous ancient rock fortress and its history.",
    },

    {
      id: "traditional-cooking-class",
      title: "Traditional Sri Lankan Cooking Class",
      category: "food",
      categoryLabel: "Food & Local Life",
      location: "Kandy",
      region: "Central Province",
      duration: "3–4 hours",
      durationHours: 3.5,
      durationGroup: "medium",
      price: 30,
      priceLKR: 9000,
      image: cookingImage,
      icon: Utensils,
      popularity: 5,
      description:
        "Learn about local ingredients, spices and traditional Sri Lankan dishes.",
    },

    {
      id: "nuwara-eliya-tea",
      title: "Tea Plantation Experience in Nuwara Eliya",
      category: "nature",
      categoryLabel: "Tea & Nature",
      location: "Nuwara Eliya",
      region: "Central Province",
      duration: "2–3 hours",
      durationHours: 2.5,
      durationGroup: "short",
      price: 20,
      priceLKR: 6000,
      image: teaImage,
      icon: Leaf,
      popularity: 6,
      description:
        "Visit scenic tea-growing landscapes and learn how Ceylon tea is produced.",
    },
  ],

  cta: {
    eyebrow: "MAKE YOUR JOURNEY UNIQUE",
    title: "Make Your Sri Lankan Journey Unforgettable",
    description:
      "Combine your favorite experiences and destinations to create a journey that matches your travel style.",
    button: "Build My Trip",
    image: tripPlanningImage,
  },

  labels: {
    viewExperience: "View Experience",
    estimatedPrice: "From",
    perPerson: "(est.)",
    currency: "$",
    destinationSearch: "Search experiences",
    tripPlannerPath: "/trip-planner",
  },

  icons: {
    MapPin,
    Clock,
    Wallet,
    ArrowRight,
    Search,
    SlidersHorizontal,
    Heart,
    Compass,
    CalendarDays,
  },
};
