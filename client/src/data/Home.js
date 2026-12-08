
import {
  MapPin,
  CalendarDays,
  Compass,
  Search,
  Plane,
  TreePalm,
  Landmark,
  Mountain,
  Utensils,
  Leaf,
  Heart,
  Mail,
  Phone,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Menu,
  Globe,
  Camera,
  Play,
  X,
  Clock,
  Sparkles,
} from "lucide-react";

// Destination Images
import ellaImage from "../assets/ella2.jpg";
import sigiriyaImage from "../assets/sigiriya.jpg";
import galleFortImage from "../assets/gallefort.jpeg";
import kandyImage from "../assets/kandy.jpg";
import mirissaImage from "../assets/mirissa.jpeg";

// Experience Images
import wildlifeImage from "../assets/wildlife-category.jpeg";
import beachImage from "../assets/beach-category.jpeg";
import cultureImage from "../assets/culture-category.jpeg";
import hikingImage from "../assets/hiking.jpeg";
import foodImage from "../assets/food-category.jpeg";

// Travel Guide Images
import bestTimeImage from "../assets/besttime.jpeg";
import sevenDaysImage from "../assets/7day.jpeg";
import travelTipsImage from "../assets/traveltips.jpeg";

// Home Icons
export const HomeIcons = {
  MapPin,
  CalendarDays,
  Compass,
  Search,
  Plane,
  TreePalm,
  Landmark,
  Mountain,
  Utensils,
  Leaf,
  Heart,
  Mail,
  Phone,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Menu,
  X,
  Globe,
  Camera,
  Play,
  Clock,
  Sparkles,
};

// Home Page Content
export const homeContent = {
  hero: {
    eyebrow: "Explore · Experience · Remember",
    title: "Discover the Magic of Sri Lanka",
    description:
      "From misty mountains to golden beaches, ancient cities to vibrant culture — Sri Lanka has it all. Let TripCylon Go be your guide to unforgettable journeys.",
    exploreButton: "Explore Destinations",
    planButton: "Plan Your Trip",
  },

  search: {
    destinationLabel: "Search destination",
    destinationPlaceholder: "e.g. Ella, Sigiriya, Galle...",
    styleLabel: "Travel style",
    stylePlaceholder: "Select style",
    dateLabel: "Travel date",
    datePlaceholder: "Select dates",
    buttonText: "Search",
    styles: [
      "Nature & Wildlife",
      "Beaches",
      "Culture & Heritage",
      "Adventure & Hiking",
      "Food & Local Life",
    ],
  },

  destinations: {
    eyebrow: "Top places to visit",
    title: "Popular Destinations",
    description:
      "Explore some of Sri Lanka's most loved destinations, each with its own unique charm and unforgettable experiences.",
    buttonText: "View Details",
  },

  experiences: {
    eyebrow: "Explore by experience",
    title: "Find Your Perfect Experience",
    description:
      "Choose from a variety of experiences that match your travel style and make your Sri Lanka adventure truly special.",
  },

  planning: {
    eyebrow: "Easy & flexible",
    title: "Personalized Trip Planning",
    description:
      "Create your own itinerary, choose your favorite destinations, add activities and organize your entire journey — all in one place.",
    benefits: [
      "Build your custom itinerary",
      "Choose from top destinations",
      "Save and organize your trips",
    ],
    buttonText: "Start Planning",
    imageAlt: "Traveler enjoying Sri Lanka's mountain scenery",
  },

  guides: {
    eyebrow: "Travel tips & insights",
    title: "Featured Travel Guides",
    description:
      "Get inspired with travel tips, suggested itineraries, best times to visit and practical advice for your Sri Lanka journey.",
    buttonText: "Read More",
  },

  whyUs: {
    eyebrow: "Why TripCylon Go?",
    title: "Your Sri Lanka Travel Companion",
    features: [
      {
        title: "Discover Amazing Places",
        description: "Explore stunning destinations and hidden gems.",
        icon: Compass,
      },
      {
        title: "Plan at Your Own Pace",
        description: "Create your perfect journey with flexible planning.",
        icon: CalendarDays,
      },
      {
        title: "Keep Your Favorites",
        description: "Save and organize the places you love.",
        icon: Heart,
      },
    ],
  },

  newsletter: {
    eyebrow: "Join Our Travel Community",
    title: "Discover More of Sri Lanka",
    description:
      "Get travel tips, exclusive guides and special offers straight to your inbox.",
    placeholder: "Enter your email address",
    buttonText: "Subscribe",
  },

  footer: {
    description: "Explore Sri Lanka. Create your story.",
    quickLinksTitle: "Quick Links",
    destinationLinksTitle: "Explore Destinations",
    contactTitle: "Contact Us",
    phone: "+94 70 132 8200",
    email: "tripcylongo123@gmail.com",
    address: "Galle, Sri Lanka",
    copyright: "© 2026 TripCylon Go. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
  },
};

// Popular Destinations
export const destinationData = [
  {
    id: "ella",
    name: "Ella",
    location: "Badulla",
    image: ellaImage,
    alt: "Green mountain landscape in Sri Lanka",
  },
  {
    id: "sigiriya",
    name: "Sigiriya",
    location: "Matale",
    image: sigiriyaImage,
    alt: "Tropical mountain and historic landscape",
  },
  {
    id: "galle-fort",
    name: "Galle Fort",
    location: "Galle",
    image: galleFortImage,
    alt: "Coastal scenery in Sri Lanka",
  },
  {
    id: "kandy",
    name: "Kandy",
    location: "Kandy",
    image: kandyImage,
    alt: "Lush green tropical landscape",
  },
  {
    id: "mirissa",
    name: "Mirissa",
    location: "Matara",
    image: mirissaImage,
    alt: "Turquoise ocean and tropical beach",
  },
];

// Experience Categories
// Category IDs must match Experiences.js
export const experienceData = [
  {
    id: "wildlife",
    title: "Wildlife & Safaris",
    icon: Leaf,
    image: wildlifeImage,
  },
  {
    id: "beach",
    title: "Beach & Water",
    icon: TreePalm,
    image: beachImage,
  },
  {
    id: "culture",
    title: "Culture & Heritage",
    icon: Landmark,
    image: cultureImage,
  },
  {
    id: "adventure",
    title: "Adventure & Hiking",
    icon: Mountain,
    image: hikingImage,
  },
  {
    id: "food",
    title: "Food & Local Life",
    icon: Utensils,
    image: foodImage,
  },
];

// Featured Travel Guides
export const travelGuideData = [
  {
    id: "best-time",
    category: "TRAVEL TIPS",
    title: "Best Time to Visit Sri Lanka",
    description:
      "Discover the ideal seasons for beaches, wildlife, and cultural experiences.",
    image: bestTimeImage,
    readTime: "5 min read",
  },
  {
    id: "seven-days",
    category: "ITINERARIES",
    title: "7 Days in Sri Lanka – Perfect Itinerary",
    description:
      "A complete 7-day plan covering the must-visit spots and hidden gems.",
    image: sevenDaysImage,
    readTime: "8 min read",
  },
  {
    id: "travel-tips",
    category: "TRAVEL GUIDE",
    title: "Essential Travel Tips",
    description:
      "Useful tips for a smooth and hassle-free trip to Sri Lanka.",
    image: travelTipsImage,
    readTime: "4 min read",
  },
];

// Footer Navigation
export const footerNavigation = {
  quickLinks: [
    { label: "Home", to: "/" },
    { label: "Destinations", to: "/destinations" },
    { label: "Experiences", to: "/activities" },
    { label: "Trip Planner", to: "/trip-planner" },
    { label: "Travel Guides", to: "/travel-guides" },
  ],

  destinations: [
    { label: "Ella", to: "/destinations/ella" },
    { label: "Sigiriya", to: "/destinations/sigiriya" },
    { label: "Galle Fort", to: "/destinations/galle-fort" },
    { label: "Kandy", to: "/destinations/kandy" },
    { label: "Mirissa", to: "/destinations/mirissa" },
  ],
};