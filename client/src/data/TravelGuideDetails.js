
import {
  CalendarDays,
  Clock,
  Car,
  Sun,
  Footprints,
  ShieldCheck,
  AlertTriangle,
  Leaf,
} from "lucide-react";

import sigiriyaImage from "../assets/TravelGuidePage/sigiriya.jpeg";
import ellaImage from "../assets/TravelGuidePage/ella-guide.jpeg";
import mirissaImage from "../assets/TravelGuidePage/mirissa-guide.jpeg";
import kandyImage from "../assets/TravelGuidePage/kandy-guide.jpeg";

// ==========================================
// GUIDE HERO
// ==========================================

export const guideHero = {
  category: "Travel Tips",
  title: "The Ultimate Guide to",
  highlight: "Exploring Sri Lanka Like a Local",
  description:
    "Discover insider tips, travel advice and hidden gems to make your Sri Lankan journey unforgettable.",

  author: "Saranga Hewage",
  authorImage: null,

  date: "Oct 18, 2026",
  readTime: "8 min read",

  location: "Sri Lanka",
  image: sigiriyaImage,

  socialLinks: [
    { id: "facebook", label: "Facebook" },
    { id: "whatsapp", label: "WhatsApp" },
    { id: "x", label: "X" },
    { id: "copy", label: "Copy Link" },
  ],
};

// ==========================================
// TABLE OF CONTENTS
// ==========================================

export const guideTableOfContents = [
  {
    id: "introduction",
    number: "1",
    title: "Introduction",
  },
  {
    id: "best-time",
    number: "2",
    title: "Best Time to Visit Sri Lanka",
  },
  {
    id: "transportation",
    number: "3",
    title: "Transportation Tips",
  },
  {
    id: "budget",
    number: "4",
    title: "Budget Planning",
  },
  {
    id: "travel-tips",
    number: "5",
    title: "Essential Travel Tips",
  },
  {
    id: "mistakes",
    number: "6",
    title: "Common Mistakes to Avoid",
  },
  {
    id: "recommendations",
    number: "7",
    title: "Final Recommendations",
  },
];

// ==========================================
// MAIN ARTICLE
// ==========================================

export const guideArticle = {
  introduction: {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Sri Lanka is a traveler's paradise — a land where ancient history, golden beaches, and lush greenery come together. Whether you're a first-time visitor or a seasoned traveler, this guide will help you explore the island like a local, with practical tips, hidden gems and must-know advice.",
    ],
    image: sigiriyaImage,
    imageCaption: "The majestic Sigiriya Rock Fortress",
  },

  bestTime: {
    id: "best-time",
    title: "Best Time to Visit Sri Lanka",
    description:
      "The ideal time to visit Sri Lanka depends on the region. Generally, the west and south coasts are best from December to April, while the east coast shines from May to September.",
    image: mirissaImage,
    imageAlt: "Beautiful tropical beach in Sri Lanka",
  },

  transportation: {
    id: "transportation",
    title: "Transportation Tips",
    description:
      "Sri Lanka offers several ways to explore the island. Trains are popular for scenic journeys, while buses and private vehicles provide access to many destinations.",
    image: ellaImage,
    imageAlt: "Scenic blue train travelling through Sri Lanka",
    tips: [
      "Take the scenic train journey through the hill country.",
      "Use public buses for affordable local travel.",
      "Consider private transport for flexible sightseeing.",
      "Check travel times before planning long-distance journeys.",
    ],
  },

  budget: {
    id: "budget",
    title: "Budget Planning",
    description:
      "Plan your daily expenses according to your travel style. Accommodation, food, transport and activities can all affect your overall travel budget.",
    tips: [
      "Compare accommodation options before booking.",
      "Try local restaurants for affordable meals.",
      "Use public transportation when possible.",
      "Keep some extra money for unexpected expenses.",
    ],
  },

  travelTips: {
    id: "travel-tips",
    title: "Travel Tips for a Better Experience",
    tips: [
      "Respect local culture and traditions.",
      "Use public transport for an authentic experience.",
      "Try local food – it's delicious and affordable!",
      "Keep your valuables safe.",
      "Be ready for sudden weather changes.",
    ],
  },

  mistakes: {
    id: "mistakes",
    title: "Common Mistakes to Avoid",
    tips: [
      "Don't underestimate travel times between destinations.",
      "Avoid visiting religious places without appropriate clothing.",
      "Don't forget sunscreen and comfortable footwear.",
      "Avoid planning too many destinations in one day.",
      "Check local weather conditions before outdoor activities.",
    ],
  },

  recommendations: {
    id: "recommendations",
    title: "Final Recommendations",
    description:
      "Take your time, explore beyond the popular spots, and experience the real Sri Lanka. Enjoy local food, connect with local communities and create unforgettable memories.",
  },
};

// ==========================================
// QUICK INFORMATION SIDEBAR
// ==========================================

export const guideQuickInfo = {
  title: "Travel Tips Quick Info",

  items: [
    {
      id: "best-time",
      icon: CalendarDays,
      title: "Best Time to Visit",
      description: "Dec – Apr",
    },
    {
      id: "budget",
      icon: Sun,
      title: "Estimated Budget",
      description: "$30 – $100/day",
    },
    {
      id: "transport",
      icon: Car,
      title: "Top Transport",
      description: "Train, Bus, Car",
    },
    {
      id: "essentials",
      icon: Footprints,
      title: "Must Bring",
      description: "Comfortable Shoes, Sunscreen, Hat",
    },
  ],
};

// ==========================================
// IMPORTANT NOTICE
// ==========================================

export const guideImportantNotice = {
  icon: AlertTriangle,
  title: "Important: Things to Know",
  description:
    "Always dress modestly when visiting religious sites and avoid touching sacred objects.",
  signature: "Travel Responsibly",
  signatureIcon: Leaf,
};

// ==========================================
// AUTHOR RECOMMENDATION
// ==========================================

export const guideAuthorRecommendation = {
  title: "Author's Recommendation",
  quote:
    "Take your time, explore beyond the popular spots, and experience the real Sri Lanka.",
  author: "Saranga Hewage",
  authorImage: null,
  icon: ShieldCheck,
};

// ==========================================
// RELATED TRAVEL GUIDES
// ==========================================

export const relatedTravelGuides = [
  {
    id: "ella",
    title: "Top 10 Things to Do in Ella",
    category: "Travel Tips",
    readTime: "6 min read",
    image: ellaImage,
    link: "/travel-guides/ella",
    icon: Clock,
  },
  {
    id: "mirissa",
    title: "Mirissa Travel Guide",
    category: "Travel Tips",
    readTime: "7 min read",
    image: mirissaImage,
    link: "/travel-guides/mirissa",
    icon: Clock,
  },
  {
    id: "kandy",
    title: "Discover Kandy",
    category: "Culture",
    readTime: "6 min read",
    image: kandyImage,
    link: "/travel-guides/kandy",
    icon: Clock,
  },
];

// ==========================================
// GUIDE ACTIONS
// ==========================================

export const guideActionsContent = {
  shareTitle: "Share this article",
  saveTitle: "Save to Favorites",
  helpfulQuestion: "Was this guide helpful?",
  yesLabel: "Yes",
  noLabel: "No",
};

// ==========================================
// BOTTOM CALL TO ACTION
// ==========================================

export const guideTravelCTA = {
  title: "Turn Your Travel Inspiration into a Journey",
  highlight: "Journey",
  description: "Plan your perfect trip with TripCylon Go!",
  button: "Plan Your Trip",
  link: "/trip-planner",
};

// ==========================================
// PAGE CONTENT
// ==========================================

export const travelGuideDetailsContent = {
  hero: guideHero,
  tableOfContents: guideTableOfContents,
  article: guideArticle,
  quickInfo: guideQuickInfo,
  importantNotice: guideImportantNotice,
  authorRecommendation: guideAuthorRecommendation,
  relatedGuides: relatedTravelGuides,
  actions: guideActionsContent,
  cta: guideTravelCTA,
};
