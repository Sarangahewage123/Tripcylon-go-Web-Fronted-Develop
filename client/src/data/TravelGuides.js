
import {
  Mountain,
  Landmark,
  Utensils,
  PersonStanding,
  PawPrint,
  Wallet,
  MapPin,
  Clock,
  CalendarDays,
  Flame,
  Newspaper,
  Mail,
} from "lucide-react";

// Image Imports
import sigiriyaImage from "../assets/TravelGuidePage/sigiriya.jpeg";
import ellaImage from "../assets/TravelGuidePage/ella-guide.jpeg";
import mirissaImage from "../assets/TravelGuidePage/mirissa-guide.jpeg";
import kandyImage from "../assets/TravelGuidePage/kandy-guide.jpeg";
import bestTimeImage from "../assets/TravelGuidePage/best-time-guide.jpeg";
import wildlifeImage from "../assets/TravelGuidePage/wild-life-guide.jpeg";
import hiddenGemsImage from "../assets/TravelGuidePage/hidden-gem-guide.jpeg";

import galleImage from "../assets/TravelGuidePage/galle-fort-guide.jpeg";
import yalaImage from "../assets/TravelGuidePage/yala-guide.jpeg";
import arugamBayImage from "../assets/TravelGuidePage/arugambay-guide.jpeg";
import nuwaraEliyaImage from "../assets/TravelGuidePage/nuwaraeliya-guide.webp";
import anuradhapuraImage from "../assets/TravelGuidePage/anuradhapura-guide.jpeg";

// Hero Section
export const travelGuidesHero = {
  badge: "Travel Guides",
  title: "Explore Sri Lanka",
  highlight: "Like a Local",
  description:
    "Discover travel tips, hidden gems and expert guides to make your Sri Lankan journey unforgettable.",
  placeholder: "Search travel guides...",
};

// Featured Guide
export const featuredGuide = {
  badge: "Featured Guide",
  location: "Sigiriya",
  title: "A Complete Guide to Sigiriya Rock Fortress",
  description:
    "Discover the ancient wonder of Sigiriya, explore its history, best time to visit and travel tips for an amazing experience.",
  readTime: "8 min read",
  date: "Oct 25, 2026",
  image: sigiriyaImage,
  link: "/travel-guides/sigiriya",
  icon: MapPin,
};

// Guide Categories
export const guideCategories = [
  {
    id: "travel-tips",
    title: "Travel Tips",
    icon: Mountain,
    link: "/travel-guides/category/travel-tips",
  },
  {
    id: "culture",
    title: "Culture",
    icon: Landmark,
    link: "/travel-guides/category/culture",
  },
  {
    id: "food",
    title: "Food",
    icon: Utensils,
    link: "/travel-guides/category/food",
  },
  {
    id: "adventure",
    title: "Adventure",
    icon: PersonStanding,
    link: "/travel-guides/category/adventure",
  },
  {
    id: "wildlife",
    title: "Wildlife",
    icon: PawPrint,
    link: "/travel-guides/category/wildlife",
  },
  {
    id: "budget-travel",
    title: "Budget Travel",
    icon: Wallet,
    link: "/travel-guides/category/budget-travel",
  },
];


// Popular Travel Guides
export const popularGuides = [
  {
    id: "ella",
    location: "Ella",
    title: "Top 10 Things to Do in Ella",
    description:
      "From scenic train rides to breathtaking viewpoints...",
    image: ellaImage,
    readTime: "6 min read",
    date: "Oct 20, 2026",
    link: "/travel-guides/ella",
    icon: MapPin,
    categories: ["adventure"],
  },
  {
    id: "mirissa",
    location: "Mirissa",
    title: "Mirissa Travel Guide",
    description:
      "Best beaches, whale watching and more...",
    image: mirissaImage,
    readTime: "7 min read",
    date: "Oct 18, 2026",
    link: "/travel-guides/mirissa",
    icon: MapPin,
    categories: ["adventure"],
  },
  {
    id: "kandy",
    location: "Kandy",
    title: "Discover Kandy",
    description:
      "Culture, history and hidden gems...",
    image: kandyImage,
    readTime: "6 min read",
    date: "Oct 15, 2026",
    link: "/travel-guides/kandy",
    icon: MapPin,
    categories: ["culture"],
  },
  {
    id: "galle",
    location: "Galle",
    title: "Explore Galle Fort",
    description:
      "Discover the historic Galle Fort, colonial architecture and beautiful coastal views.",
    image: galleImage,
    readTime: "7 min read",
    date: "Nov 05, 2026",
    link: "/travel-guides/galle",
    icon: MapPin,
    categories: ["culture"],
  },
  {
    id: "yala",
    location: "Yala",
    title: "Yala National Park Travel Guide",
    description:
      "Explore wildlife, discover safari experiences and spot amazing animals.",
    image: yalaImage,
    readTime: "8 min read",
    date: "Nov 08, 2026",
    link: "/travel-guides/yala",
    icon: MapPin,
    categories: ["wildlife"],
  },
  {
    id: "arugam-bay",
    location: "Arugam Bay",
    title: "Arugam Bay Travel Guide",
    description:
      "Discover surfing beaches, coastal attractions and local experiences.",
    image: arugamBayImage,
    readTime: "6 min read",
    date: "Nov 10, 2026",
    link: "/travel-guides/arugam-bay",
    icon: MapPin,
    categories: ["adventure"],
  },
];


// Latest Articles
export const latestArticles = [
  {
    id: "best-time",
    title: "Best Time to Visit Sri Lanka",
    description: "Plan your trip at the perfect time.",
    image: bestTimeImage,
    date: "Oct 12, 2026",
    link: "/travel-guides/best-time-to-visit",
    icon: CalendarDays,
  },
  {
    id: "wildlife",
    title: "Wildlife in Sri Lanka",
    description: "Meet the amazing wildlife.",
    image: wildlifeImage,
    date: "Oct 10, 2026",
    link: "/travel-guides/wildlife",
    icon: CalendarDays,
  },
  {
    id: "hidden-gems",
    title: "Hidden Gems of Sri Lanka",
    description: "Explore lesser-known spots.",
    image: hiddenGemsImage,
    date: "Oct 08, 2026",
    link: "/travel-guides/hidden-gems",
    icon: CalendarDays,
  },
  {
    id: "nuwara-eliya",
    title: "Discover Nuwara Eliya",
    description:
      "Explore beautiful tea plantations, cool weather and scenic mountain views.",
    image: nuwaraEliyaImage,
    date: "Nov 12, 2026",
    link: "/travel-guides/nuwara-eliya",
    icon: CalendarDays,
  },
  {
    id: "anuradhapura",
    title: "Explore Ancient Anuradhapura",
    description:
      "Discover ancient ruins, sacred sites and Sri Lanka's rich history.",
    image: anuradhapuraImage,
    date: "Nov 14, 2026",
    link: "/travel-guides/anuradhapura",
    icon: CalendarDays,
  },
];

// Newsletter
export const travelGuidesNewsletter = {
  icon: Mail,
  title: "Get Travel Inspiration",
  description:
    "Subscribe to our newsletter for travel tips, new guides and exclusive updates.",
  placeholder: "Enter your email address",
  button: "Subscribe",
};

// Section Headings and Labels
export const travelGuidesContent = {
  hero: travelGuidesHero,

  featured: featuredGuide,

  categories: {
    title: "Browse Categories",
    subtitle: "Find guides based on what interests you.",
    button: "View All Categories",
  },

  popular: {
    title: "Popular Travel Guides",
    subtitle: "Most read guides by fellow travelers.",
    button: "View All Guides",
    readTimeIcon: Clock,
    favoriteIcon: Flame,
  },

  articles: {
    title: "Latest Articles",
    subtitle: "Get the latest travel tips and updates.",
    button: "View All Articles",
    icon: Newspaper,
  },

  newsletter: travelGuidesNewsletter,
};
