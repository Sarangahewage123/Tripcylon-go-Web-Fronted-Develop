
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
import bestTimeImage from "../assets/TravelGuidePage/best-time-guide.jpeg";
import wildlifeImage from "../assets/TravelGuidePage/wild-life-guide.jpeg";
import hiddenGemsImage from "../assets/TravelGuidePage/hidden-gem-guide.jpeg";

import sigiriyaGuide from "../assets/TravelGuidePage/sigiriya-guide.jpeg";
import ellaGuide from "../assets/TravelGuidePage/ellaguide.jpeg";
import mirissaGuide from "../assets/TravelGuidePage/mirissa-guides.jpeg";
import kandyGuide from "../assets/TravelGuidePage/kandy.jpeg";
import bestTime from "../assets/TravelGuidePage/best-time.jpeg";
import wildLife from "../assets/TravelGuidePage/wild-life.jpeg";
import hiddenGem from "../assets/TravelGuidePage/hidden-jem.jpeg";

const createGuide = ({
  slug,
  category,
  title,
  highlight,
  description,
  date,
  readTime,
  location,
  image,
  introduction,
  introductionImage,
  introductionCaption,
  bestTime,
  transportation,
  budget,
  travelTips,
  mistakes,
  recommendations,
  quickInfo,
}) => ({
  slug,

  hero: {
    category,
    title,
    highlight,
    description,
    author: "Saranga Hewage",
    authorImage: null,
    date,
    readTime,
    location,
    image,
  },

  tableOfContents: [
    { id: "introduction", number: "1", title: "Introduction" },
    { id: "best-time", number: "2", title: "Best Time to Visit" },
    { id: "transportation", number: "3", title: "Transportation Tips" },
    { id: "budget", number: "4", title: "Budget Planning" },
    { id: "travel-tips", number: "5", title: "Essential Travel Tips" },
    { id: "mistakes", number: "6", title: "Common Mistakes to Avoid" },
    { id: "recommendations", number: "7", title: "Final Recommendations" },
  ],

  article: {
    introduction: {
      id: "introduction",
      title: "Introduction",
      paragraphs: [introduction],
      image: introductionImage || image,
      imageCaption: introductionCaption,
    },

    bestTime: {
      id: "best-time",
      title: "Best Time to Visit",
      description: bestTime,
    },

    transportation: {
      id: "transportation",
      title: "Transportation Tips",
      description: transportation,
      tips: [
        "Plan your journey before travelling.",
        "Check public transport schedules.",
        "Consider private transport for flexible sightseeing.",
        "Allow extra time for long-distance journeys.",
      ],
    },

    budget: {
      id: "budget",
      title: "Budget Planning",
      description: budget,
      tips: [
        "Compare accommodation prices.",
        "Try local restaurants.",
        "Plan activity expenses in advance.",
        "Keep some extra money for unexpected expenses.",
      ],
    },

    travelTips: {
      id: "travel-tips",
      title: "Essential Travel Tips",
      tips: travelTips,
    },

    mistakes: {
      id: "mistakes",
      title: "Common Mistakes to Avoid",
      tips: mistakes,
    },

    recommendations: {
      id: "recommendations",
      title: "Final Recommendations",
      description: recommendations,
    },
  },

  quickInfo: {
    title: `${location} Quick Info`,
    items: quickInfo.map((item, index) => ({
      ...item,
      id: `info-${index}`,
    })),
  },

  importantNotice: {
    icon: AlertTriangle,
    title: "Important: Things to Know",
    description:
      "Respect local communities, cultural traditions and the natural environment during your visit.",
    signature: "Travel Responsibly",
    signatureIcon: Leaf,
  },

  authorRecommendation: {
    title: "Author's Recommendation",
    quote: recommendations,
    author: "Saranga Hewage",
    authorImage: null,
    icon: ShieldCheck,
  },

  actions: {
    shareTitle: "Share this article",
    saveTitle: "Save to Favorites",
    helpfulQuestion: "Was this guide helpful?",
    yesLabel: "Yes",
    noLabel: "No",
  },

  cta: {
    title: "Turn Your Travel Inspiration into a Journey",
    highlight: "Journey",
    description: "Plan your perfect trip with TripCylon Go!",
    button: "Plan Your Trip",
    link: "/trip-planner",
  },
});

const commonQuickInfo = [
  {
    icon: CalendarDays,
    title: "Best Time to Visit",
    description: "Dec – Apr",
  },
  {
    icon: Sun,
    title: "Estimated Budget",
    description: "$30 – $100/day",
  },
  {
    icon: Car,
    title: "Top Transport",
    description: "Train, Bus, Car",
  },
  {
    icon: Footprints,
    title: "Must Bring",
    description: "Comfortable Shoes, Sunscreen",
  },
];

export const travelGuidesDetails = {
  sigiriya: createGuide({
    slug: "sigiriya",
    category: "History & Culture",
    title: "A Complete Guide to sigiriya",
    highlight: "Sigiriya Rock Fortress",
    description:
      "Discover the ancient wonder of Sigiriya, explore its fascinating history, breathtaking views and essential travel tips.",
    date: "Oct 25, 2026",
    readTime: "8 min read",
    location: "Sigiriya",
    image: sigiriyaGuide,
    introduction:
      "Sigiriya is one of Sri Lanka's most iconic historical destinations. Known as the Lion Rock, this ancient rock fortress offers incredible architecture, gardens, frescoes and panoramic views.",
    introductionImage: sigiriyaImage,
    introductionCaption: "The magnificent Sigiriya Rock Fortress",
    bestTime:
      "January to April is generally a good period to visit Sigiriya, with relatively dry weather. Early mornings are ideal for climbing before the midday heat.",
    transportation:
      "Sigiriya can be reached by bus, taxi or private vehicle from Dambulla. Many travellers combine Sigiriya with nearby attractions.",
    budget:
      "Plan for entrance tickets, transport, meals and accommodation. Your total cost depends on your travel style and accommodation choice.",
    travelTips: [
      "Start climbing early in the morning.",
      "Wear comfortable walking shoes.",
      "Carry enough drinking water.",
      "Follow the designated visitor paths.",
      "Respect the historical site and its surroundings.",
    ],
    mistakes: [
      "Starting the climb during the hottest hours.",
      "Forgetting drinking water.",
      "Wearing uncomfortable footwear.",
      "Not allowing enough time for sightseeing.",
      "Ignoring local safety instructions.",
    ],
    recommendations:
      "Explore the fortress early, enjoy the surrounding gardens and take time to discover the history behind this remarkable UNESCO World Heritage Site.",
    quickInfo: commonQuickInfo,
  }),

  ella: createGuide({
    slug: "ella",
    category: "Adventure",
    title: "Discover the Beauty of ella",
    highlight: "Ella, Sri Lanka",
    description:
      "Explore scenic train journeys, mountain viewpoints, waterfalls and unforgettable experiences in Ella.",
    date: "Oct 20, 2026",
    readTime: "6 min read",
    location: "Ella",
    image: ellaGuide,
    introduction:
      "Ella is a beautiful hill-country destination surrounded by green mountains, tea plantations and spectacular landscapes. It is popular among travellers looking for nature, adventure and relaxing experiences.",
    introductionImage: ellaImage,
    introductionCaption: "The beautiful mountain scenery of Ella",
    bestTime:
      "Ella can be visited throughout the year. January to March is often a popular period for clearer views, although hill-country weather can change quickly.",
    transportation:
      "Ella is famous for its scenic train journey. Visitors can also reach Ella by bus, taxi or private vehicle from nearby towns.",
    budget:
      "Accommodation, transport, food and adventure activities are the main expenses. Guesthouses and local restaurants offer options for different budgets.",
    travelTips: [
      "Experience the scenic train journey.",
      "Visit Nine Arch Bridge early.",
      "Wear suitable shoes for hiking.",
      "Check weather conditions before hikes.",
      "Keep your camera ready for viewpoints.",
    ],
    mistakes: [
      "Underestimating hiking times.",
      "Ignoring changing weather conditions.",
      "Visiting popular viewpoints only at busy times.",
      "Not booking train tickets in advance when needed.",
      "Leaving rubbish in natural areas.",
    ],
    recommendations:
      "Spend at least two days exploring Ella. Enjoy the viewpoints, discover local cafés and take time to experience the peaceful hill-country atmosphere.",
    quickInfo: [
      commonQuickInfo[0],
      commonQuickInfo[1],
      {
        icon: Car,
        title: "Top Transport",
        description: "Train, Bus, Tuk-tuk",
      },
      commonQuickInfo[3],
    ],
  }),

  

  mirissa: createGuide({
    slug: "mirissa",
    category: "Beach & Relaxation",
    title: "Your Complete Guide to mirissa",
    highlight: "Mirissa Beach",
    description:
      "Discover beautiful beaches, whale watching experiences, coastal cafés and relaxing activities in Mirissa.",
    date: "Oct 18, 2026",
    readTime: "7 min read",
    location: "Mirissa",
    image: mirissaGuide,
    introduction:
      "Mirissa is a popular coastal destination in southern Sri Lanka. Its golden beaches, ocean views and relaxed atmosphere make it a favourite destination for beach lovers.",
    introductionImage: mirissaImage,
    introductionCaption: "The tropical coastline of Mirissa",
    bestTime:
      "December to April is generally a favourable period for visiting Mirissa, with calmer conditions along the southern coast.",
    transportation:
      "Mirissa is accessible by train and bus through Matara or Weligama. Tuk-tuks and taxis are useful for local journeys.",
    budget:
      "Your expenses mainly depend on accommodation, restaurants and ocean activities. There are options ranging from budget guesthouses to beachfront hotels.",
    travelTips: [
      "Check sea conditions before swimming.",
      "Choose responsible whale-watching operators.",
      "Carry sunscreen and a reusable water bottle.",
      "Explore nearby coastal attractions.",
      "Respect marine life and beach environments.",
    ],
    mistakes: [
      "Swimming in rough sea conditions.",
      "Ignoring local beach safety advice.",
      "Choosing irresponsible wildlife tours.",
      "Forgetting sun protection.",
      "Leaving waste on the beach.",
    ],
    recommendations:
      "Enjoy Mirissa at a relaxed pace. Explore the coastline, try local seafood and choose responsible ocean activities.",
    quickInfo: [
      commonQuickInfo[0],
      commonQuickInfo[1],
      {
        icon: Car,
        title: "Top Transport",
        description: "Bus, Train, Tuk-tuk",
      },
      commonQuickInfo[3],
    ],
  }),

  kandy: createGuide({
    slug: "kandy",
    category: "Culture & History",
    title: "Explore the Cultural Heart of Sri Lanka",
    highlight: "Kandy",
    description:
      "Discover sacred landmarks, historic attractions, beautiful gardens and the rich culture of Kandy.",
    date: "Oct 15, 2026",
    readTime: "6 min read",
    location: "Kandy",
    image: kandyGuide,
    introduction:
      "Kandy is a historic city surrounded by hills and centred around a beautiful lake. It is an important cultural destination and home to the Temple of the Sacred Tooth Relic.",
    introductionImage: kandyImage,
    introductionCaption: "The cultural beauty of Kandy",
    bestTime:
      "Kandy can be visited throughout the year. January to April is often suitable for exploring the city, but visitors should check local weather conditions.",
    transportation:
      "Kandy is connected to many Sri Lankan cities by train and bus. Tuk-tuks and taxis are convenient for exploring attractions around the city.",
    budget:
      "Plan expenses for accommodation, meals, transport and attraction entry fees. Local food and public transport can help manage costs.",
    travelTips: [
      "Dress modestly when visiting religious sites.",
      "Visit the Temple of the Tooth respectfully.",
      "Explore Kandy Lake on foot.",
      "Allow time for the Royal Botanical Gardens.",
      "Check local event schedules before visiting.",
    ],
    mistakes: [
      "Ignoring dress requirements at temples.",
      "Planning too many attractions in one day.",
      "Not allowing time for traffic.",
      "Forgetting to check attraction opening times.",
      "Disrespecting religious customs.",
    ],
    recommendations:
      "Explore Kandy beyond its famous landmarks. Enjoy its cultural atmosphere, local food and surrounding natural attractions.",
    quickInfo: commonQuickInfo,
  }),

  "best-time-to-visit": createGuide({
    slug: "best-time-to-visit",
    category: "Travel Tips",
    title: "When Should You Visit",
    highlight: "Sri Lanka?",
    description:
      "Understand Sri Lanka's seasonal weather patterns and choose the best time for your travel plans.",
    date: "Oct 12, 2026",
    readTime: "7 min read",
    location: "Sri Lanka",
    image: bestTime,
    introduction:
      "Sri Lanka is a year-round destination, but its two monsoon seasons affect different parts of the island. Understanding regional weather patterns helps you plan a better trip.",
    introductionImage: bestTimeImage,
    introductionCaption: "Discover Sri Lanka in every season",
    bestTime:
      "December to April is generally favourable for the west and south coasts. May to September is often better for the east coast. Hill-country conditions vary throughout the year.",
    transportation:
      "Trains, buses and private vehicles are available throughout the island. Weather conditions can affect journey times, so check transport updates before travelling.",
    budget:
      "Travel costs may change depending on season and demand. Compare accommodation and transport prices before confirming your dates.",
    travelTips: [
      "Check weather forecasts for each region.",
      "Consider monsoon seasons when choosing destinations.",
      "Keep flexible travel dates when possible.",
      "Pack clothing for different weather conditions.",
      "Check local conditions before outdoor activities.",
    ],
    mistakes: [
      "Assuming the entire island has the same weather.",
      "Ignoring regional monsoon patterns.",
      "Not checking weather forecasts.",
      "Planning outdoor activities without alternatives.",
      "Booking without considering seasonal demand.",
    ],
    recommendations:
      "Choose your travel dates based on the regions you want to explore. A flexible itinerary helps you enjoy Sri Lanka in different seasons.",
    quickInfo: commonQuickInfo,
  }),

  wildlife: createGuide({
    slug: "wildlife",
    category: "Wildlife & Nature",
    title: "Discover the Amazing wildlife",
    highlight: "Wildlife of Sri Lanka",
    description:
      "Explore national parks, discover native animals and learn how to experience Sri Lanka's wildlife responsibly.",
    date: "Oct 10, 2026",
    readTime: "8 min read",
    location: "Sri Lanka",
    image: wildLife,
    introduction:
      "Sri Lanka is home to diverse wildlife, including elephants, leopards, birds and many other species. Its national parks provide opportunities to experience these animals in their natural habitats.",
    introductionImage: wildlifeImage,
    introductionCaption: "Sri Lanka's incredible natural wildlife",
    bestTime:
      "Wildlife viewing opportunities vary by park and season. Research the national park you plan to visit and check current conditions before arranging a safari.",
    transportation:
      "National parks are usually reached by road. Visitors commonly arrange guided safari vehicles through responsible local operators.",
    budget:
      "Consider park entrance fees, safari vehicle charges, accommodation and transport when planning your wildlife trip.",
    travelTips: [
      "Choose responsible safari operators.",
      "Keep a safe distance from wild animals.",
      "Follow park guide instructions.",
      "Avoid feeding or disturbing wildlife.",
      "Carry suitable clothing and sun protection.",
    ],
    mistakes: [
      "Expecting guaranteed animal sightings.",
      "Making loud noises near wildlife.",
      "Ignoring safari guide instructions.",
      "Choosing operators that disturb animals.",
      "Leaving rubbish inside natural habitats.",
    ],
    recommendations:
      "Enjoy wildlife observation responsibly. Be patient, respect animal habitats and support conservation-friendly tourism.",
    quickInfo: [
      commonQuickInfo[0],
      commonQuickInfo[1],
      {
        icon: Car,
        title: "Top Transport",
        description: "Safari Jeep, Private Vehicle",
      },
      commonQuickInfo[3],
    ],
  }),

  "hidden-gems": createGuide({
    slug: "hidden-gems",
    category: "Adventure & Discovery",
    title: "Explore the Hidden Gems of Sri Lanka",
    highlight: "Sri Lanka",
    description:
      "Discover peaceful villages, lesser-known destinations and unique experiences away from the usual tourist routes.",
    date: "Oct 08, 2026",
    readTime: "7 min read",
    location: "Sri Lanka",
    image: hiddenGem,
    introduction:
      "Beyond Sri Lanka's famous attractions, there are many lesser-known places waiting to be explored. These destinations offer opportunities to experience local communities, nature and everyday island life.",
    introductionImage: hiddenGemsImage,
    introductionCaption: "Discover the quieter side of Sri Lanka",
    bestTime:
      "The best time depends on the region you choose. Check local weather conditions and accessibility before visiting less-developed destinations.",
    transportation:
      "Some hidden destinations are easier to reach by private vehicle or tuk-tuk. Research routes and transport availability before starting your journey.",
    budget:
      "Budget for transport, accommodation, meals and local activities. Less-visited destinations may have fewer facilities, so plan ahead.",
    travelTips: [
      "Research destinations before travelling.",
      "Ask local communities for guidance.",
      "Carry essential supplies.",
      "Respect private property and local customs.",
      "Keep natural areas clean.",
    ],
    mistakes: [
      "Travelling without checking accessibility.",
      "Assuming every location has tourist facilities.",
      "Not carrying enough essentials.",
      "Ignoring local advice.",
      "Leaving rubbish in quiet natural areas.",
    ],
    recommendations:
      "Explore responsibly and take time to connect with local communities. The most memorable experiences are not always found on the main tourist routes.",
    quickInfo: commonQuickInfo,
  }),
};

export const getTravelGuideBySlug = (slug) =>
  travelGuidesDetails[slug] || null;

// Backward-compatible exports for existing components.
// These currently point to the Sigiriya guide.
const defaultGuide = travelGuidesDetails.sigiriya;

export const guideHero = defaultGuide.hero;
export const guideTableOfContents = defaultGuide.tableOfContents;
export const guideArticle = defaultGuide.article;
export const guideQuickInfo = defaultGuide.quickInfo;
export const guideImportantNotice = defaultGuide.importantNotice;
export const guideAuthorRecommendation = defaultGuide.authorRecommendation;
export const relatedTravelGuides = [
  {
    id: "ella",
    title: "Top 10 Things to Do in Ella",
    category: "Adventure",
    readTime: "6 min read",
    image: ellaImage,
    link: "/travel-guides/ella",
    icon: Clock,
  },
  {
    id: "mirissa",
    title: "Mirissa Travel Guide",
    category: "Beach & Relaxation",
    readTime: "7 min read",
    image: mirissaImage,
    link: "/travel-guides/mirissa",
    icon: Clock,
  },
  {
    id: "kandy",
    title: "Discover Kandy",
    category: "Culture & History",
    readTime: "6 min read",
    image: kandyImage,
    link: "/travel-guides/kandy",
    icon: Clock,
  },
];

export const guideActionsContent = defaultGuide.actions;
export const guideTravelCTA = defaultGuide.cta;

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
