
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
  image:
    "https://images.unsplash.com/photo-1588598198321-9735fd5f2f1b?w=1000",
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
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
    readTime: "6 min read",
    date: "Oct 20, 2026",
    link: "/travel-guides/ella",
    icon: MapPin,
  },
  {
    id: "mirissa",
    location: "Mirissa",
    title: "Mirissa Travel Guide",
    description:
      "Best beaches, whale watching and more...",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    readTime: "7 min read",
    date: "Oct 18, 2026",
    link: "/travel-guides/mirissa",
    icon: MapPin,
  },
  {
    id: "kandy",
    location: "Kandy",
    title: "Discover Kandy",
    description:
      "Culture, history and hidden gems...",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=800",
    readTime: "6 min read",
    date: "Oct 15, 2026",
    link: "/travel-guides/kandy",
    icon: MapPin,
  },
];

// Latest Articles
export const latestArticles = [
  {
    id: "best-time",
    title: "Best Time to Visit Sri Lanka",
    description: "Plan your trip at the perfect time.",
    image:
      "https://images.unsplash.com/photo-1546708973-b339540b5162?w=600",
    date: "Oct 12, 2026",
    link: "/travel-guides/best-time-to-visit",
    icon: CalendarDays,
  },
  {
    id: "wildlife",
    title: "Wildlife in Sri Lanka",
    description: "Meet the amazing wildlife.",
    image:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=600",
    date: "Oct 10, 2026",
    link: "/travel-guides/wildlife",
    icon: CalendarDays,
  },
  {
    id: "hidden-gems",
    title: "Hidden Gems of Sri Lanka",
    description: "Explore lesser-known spots.",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600",
    date: "Oct 08, 2026",
    link: "/travel-guides/hidden-gems",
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
