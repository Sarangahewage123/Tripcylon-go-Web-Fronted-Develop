
import {
  Waves,
  Bird,
  Camera,
  Sailboat,
  ShoppingBag,
  Trees,
  Mountain,
  Utensils,
  Compass,
  Leaf,
} from "lucide-react";

export const experienceDetails = [
  // 1. Whale Watching in Mirissa
  {
    id: "whale-watching-mirissa",
    title: "Whale Watching in Mirissa",
    category: "Marine Adventure",
    categoryIcon: Waves,
    location: "Mirissa, Southern Province, Sri Lanka",
    shortLocation: "Mirissa, Southern Province",
    rating: 4.8,
    reviewCount: 124,
    duration: "3 - 4 hours",
    bestTime: "Nov – Apr",
    price: 35,
    activityType: "Boat Tour",

    description:
      "Witness the majestic blue whales and playful dolphins in their natural habitat during an unforgettable ocean adventure in Mirissa.",

    overview:
      "Set off on a thrilling ocean adventure from Mirissa and explore the deep blue waters of the Indian Ocean, home to some of the world's largest marine life. This experience gives you the chance to see blue whales, sperm whales, dolphins, and more, all in their natural environment. Guided by experienced crews, you'll enjoy a safe and memorable journey while taking in the stunning coastal views.",

    heroImage:
      "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1800&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
    ],

    highlights: [
      {
        icon: Bird,
        title: "See Blue Whales",
        description: "One of the largest creatures on Earth",
      },
      {
        icon: Waves,
        title: "Spot Dolphins",
        description: "Playful and friendly marine life",
      },
      {
        icon: Camera,
        title: "Scenic Ocean Views",
        description: "Beautiful coastline and clear waters",
      },
      {
        icon: Sailboat,
        title: "Expert Guides",
        description: "Experienced and friendly crew",
      },
    ],

    included: [
      "Boat ride",
      "Experienced crew",
      "Safety equipment",
      "Water and refreshments",
    ],

    bring: [
      "Sunglasses and hat",
      "Sunscreen",
      "Light jacket (optional)",
      "Camera",
    ],

    safety: [
      "Follow crew instructions",
      "Wear life jackets",
      "Keep a safe distance",
      "No littering, protect marine life",
    ],

    latitude: 5.9485,
    longitude: 80.4716,

    travel: {
      location: "Mirissa, Southern Province",
      transport:
        "By car (2.5 hrs from Colombo) | By bus (3 hrs) | By train (3.5 hrs)",
      bestTime: "November to April (calm seas, better visibility)",
      tips:
        "Book in advance during peak season, be ready for sea conditions, and bring a camera to capture the moment.",
    },

    relatedIds: [
      "safari-udawalawe",
      "sunrise-little-adams-peak",
      "sigiriya-rock-fortress",
      "traditional-cooking-class",
    ],
  },

  
{
  id: "nuwara-eliya-tea",

  title: "Tea Plantation Experience in Nuwara Eliya",

  category: "Tea & Nature",

  categoryIcon: Leaf,

  location: "Nuwara Eliya, Central Province, Sri Lanka",

  shortLocation: "Nuwara Eliya, Central Province",

  rating: 4.8,

  reviewCount: 118,

  duration: "2 - 3 hours",

  bestTime: "Jan – Apr",

  price: 20,

  activityType: "Nature & Cultural Tour",

  description:
    "Explore the beautiful green tea plantations of Nuwara Eliya and discover the secrets behind Sri Lanka's world-famous Ceylon tea.",

  overview:
    "Discover the peaceful landscapes of Nuwara Eliya through an unforgettable tea plantation experience. Walk through endless rows of green tea bushes, learn how tea leaves are carefully picked, and explore the traditional process of turning fresh leaves into world-famous Ceylon tea. Visit a local tea factory, meet experienced tea workers, and enjoy the opportunity to taste freshly prepared Sri Lankan tea while taking in the breathtaking mountain scenery.",

  heroImage:
    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1800&q=85",

  gallery: [
    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=85",
  ],

  highlights: [
    {
      icon: Leaf,
      title: "Explore Tea Plantations",
      description: "Walk through beautiful green tea-growing landscapes",
    },
    {
      icon: Camera,
      title: "Scenic Mountain Views",
      description: "Capture breathtaking views of the Nuwara Eliya hills",
    },
    {
      icon: Compass,
      title: "Discover Tea Production",
      description: "Learn how fresh tea leaves become Ceylon tea",
    },
    {
      icon: Utensils,
      title: "Taste Fresh Ceylon Tea",
      description: "Enjoy the rich flavors of locally produced Sri Lankan tea",
    },
  ],

  included: [
    "Guided tea plantation visit",
    "Tea factory tour",
    "Tea production demonstration",
    "Ceylon tea tasting",
  ],

  bring: [
    "Comfortable walking shoes",
    "Camera",
    "Light jacket",
    "Water bottle",
  ],

  safety: [
    "Follow plantation guide instructions",
    "Stay on designated walking paths",
    "Be careful on wet and slippery plantation trails",
    "Respect tea workers and plantation property",
  ],

  latitude: 6.9497,

  longitude: 80.7891,

  travel: {
    location: "Nuwara Eliya, Central Province",

    transport:
      "By car (5–6 hrs from Colombo) | By bus (6–7 hrs) | By train to Nanu Oya followed by a short road transfer",

    bestTime: "January to April (pleasant weather and scenic plantation views)",

    tips:
      "Start your visit in the morning, wear comfortable shoes for walking through tea plantations, and bring a light jacket because Nuwara Eliya can be cool.",
  },

  relatedIds: [
    "sunrise-little-adams-peak",
    "safari-udawalawe",
    "traditional-cooking-class",
  ],
},


  // 2. Safari Adventure in Udawalawe
  {
    id: "safari-udawalawe",
    title: "Safari Adventure in Udawalawe",
    category: "Wildlife & Safari",
    categoryIcon: Trees,
    location: "Udawalawe National Park, Sri Lanka",
    shortLocation: "Udawalawe, Southern Province",
    rating: 4.9,
    reviewCount: 98,
    duration: "4 - 6 hours",
    bestTime: "May – September",
    price: 40,
    activityType: "Jeep Safari",

    description:
      "Explore the wild landscapes of Udawalawe and observe elephants and other wildlife in their natural habitat.",

    overview:
      "Experience an exciting wildlife adventure through Udawalawe National Park. Travel through beautiful grasslands and reservoirs while looking for elephants, crocodiles, water buffaloes, and colourful bird species. An experienced safari guide will help you discover the park and its amazing wildlife.",

    heroImage:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1800&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85",
    ],

    highlights: [
      {
        icon: Trees,
        title: "Wildlife Safari",
        description: "Explore natural habitats",
      },
      {
        icon: Bird,
        title: "Bird Watching",
        description: "Discover colourful bird species",
      },
      {
        icon: Camera,
        title: "Nature Photography",
        description: "Capture unforgettable moments",
      },
      {
        icon: Compass,
        title: "Expert Guides",
        description: "Learn from local safari guides",
      },
    ],

    included: [
      "Safari jeep",
      "Experienced driver",
      "Park exploration",
      "Bottled water",
    ],

    bring: [
      "Sunglasses and hat",
      "Sunscreen",
      "Camera",
      "Comfortable clothing",
    ],

    safety: [
      "Stay inside the jeep",
      "Follow guide instructions",
      "Do not feed animals",
      "Respect wildlife",
    ],

    latitude: 6.4378,
    longitude: 80.8982,

    travel: {
      location: "Udawalawe National Park",
      transport:
        "By car from Colombo (4–5 hours) | By bus via Embilipitiya",
      bestTime: "May to September for good wildlife viewing",
      tips:
        "Choose an early morning safari, bring binoculars, and keep a respectful distance from wildlife.",
    },

    relatedIds: [
      "whale-watching-mirissa",
      "sunrise-little-adams-peak",
      "sigiriya-rock-fortress",
      "traditional-cooking-class",
    ],
  },

  // 3. Sunrise Hike at Little Adam's Peak
  {
    id: "sunrise-little-adams-peak",
    title: "Sunrise Hike at Little Adam's Peak",
    category: "Adventure & Hiking",
    categoryIcon: Mountain,
    location: "Ella, Uva Province, Sri Lanka",
    shortLocation: "Ella, Uva Province",
    rating: 4.9,
    reviewCount: 86,
    duration: "2 - 3 hours",
    bestTime: "Jan – Apr",
    price: 15,
    activityType: "Hiking",

    description:
      "Enjoy a beautiful sunrise hike and discover breathtaking mountain views in Ella.",

    overview:
      "Start your day with a refreshing hike to Little Adam's Peak in Ella. Follow a scenic trail through tea plantations and green hills before reaching the summit. Enjoy panoramic views of the surrounding mountains and valleys, especially during the beautiful early morning sunrise.",

    heroImage:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85",
    ],

    highlights: [
      {
        icon: Mountain,
        title: "Mountain Views",
        description: "Enjoy panoramic landscapes",
      },
      {
        icon: Camera,
        title: "Sunrise Photography",
        description: "Capture beautiful sunrise views",
      },
      {
        icon: Trees,
        title: "Tea Plantations",
        description: "Walk through green tea fields",
      },
      {
        icon: Compass,
        title: "Guided Hiking",
        description: "Explore with local guides",
      },
    ],

    included: [
      "Guided hike",
      "Local guide",
      "Drinking water",
      "Scenic viewpoints",
    ],

    bring: [
      "Comfortable shoes",
      "Water bottle",
      "Camera",
      "Light jacket",
    ],

    safety: [
      "Stay on marked paths",
      "Follow your guide",
      "Wear suitable shoes",
      "Check weather conditions",
    ],

    latitude: 6.8721,
    longitude: 81.0572,

    travel: {
      location: "Ella, Uva Province",
      transport:
        "By train from Kandy | By car from Colombo (5–6 hours)",
      bestTime: "January to April for clearer morning views",
      tips:
        "Start early for sunrise, bring water, and wear comfortable walking shoes.",
    },

    relatedIds: [
      "whale-watching-mirissa",
      "safari-udawalawe",
      "sigiriya-rock-fortress",
      "traditional-cooking-class",
    ],
  },

  // 4. Sigiriya Rock Fortress
  {
    id: "sigiriya-rock-fortress",
    title: "Explore Sigiriya Rock Fortress",
    category: "Culture & Heritage",
    categoryIcon: Compass,
    location: "Sigiriya, Central Province, Sri Lanka",
    shortLocation: "Sigiriya, Central Province",
    rating: 4.8,
    reviewCount: 112,
    duration: "3 - 5 hours",
    bestTime: "Jan – Apr",
    price: 25,
    activityType: "Heritage Tour",

    description:
      "Discover the ancient history and remarkable architecture of Sri Lanka's iconic Sigiriya Rock Fortress.",

    overview:
      "Explore one of Sri Lanka's most famous historical landmarks. Climb the impressive rock fortress, discover ancient frescoes, landscaped gardens, and fascinating archaeological remains. Enjoy spectacular views from the summit while learning about the history of this remarkable UNESCO World Heritage Site.",

    heroImage:
      "https://images.unsplash.com/photo-1588598198321-9735fd5c2e1b?auto=format&fit=crop&w=1800&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1588598198321-9735fd5c2e1b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",
    ],

    highlights: [
      {
        icon: Mountain,
        title: "Ancient Fortress",
        description: "Explore a historic landmark",
      },
      {
        icon: Camera,
        title: "Scenic Views",
        description: "Enjoy panoramic views",
      },
      {
        icon: Compass,
        title: "Cultural History",
        description: "Discover ancient stories",
      },
      {
        icon: Trees,
        title: "Royal Gardens",
        description: "Walk through landscaped gardens",
      },
    ],

    included: [
      "Guided tour",
      "Historical explanations",
      "Garden exploration",
      "Local assistance",
    ],

    bring: [
      "Comfortable shoes",
      "Water bottle",
      "Sunscreen",
      "Camera",
    ],

    safety: [
      "Use designated stairways",
      "Follow site instructions",
      "Stay hydrated",
      "Respect historical structures",
    ],

    latitude: 7.957,
    longitude: 80.7603,

    travel: {
      location: "Sigiriya, Central Province",
      transport:
        "By car from Colombo (4–5 hours) | By bus via Dambulla",
      bestTime: "January to April for generally drier conditions",
      tips:
        "Start early to avoid the midday heat and allow enough time to explore the gardens.",
    },

    relatedIds: [
      "whale-watching-mirissa",
      "safari-udawalawe",
      "sunrise-little-adams-peak",
      "traditional-cooking-class",
    ],
  },

  // 5. Traditional Sri Lankan Cooking Class
  {
    id: "traditional-cooking-class",
    title: "Traditional Sri Lankan Cooking Class",
    category: "Food & Local Life",
    categoryIcon: Utensils,
    location: "Kandy, Central Province, Sri Lanka",
    shortLocation: "Kandy, Central Province",
    rating: 4.7,
    reviewCount: 74,
    duration: "3 - 4 hours",
    bestTime: "Year Round",
    price: 30,
    activityType: "Cooking Class",

    description:
      "Discover authentic Sri Lankan flavours and learn to prepare traditional local dishes.",

    overview:
      "Join a hands-on cooking experience and discover the flavours of traditional Sri Lankan cuisine. Learn about local ingredients, spices, and cooking methods while preparing popular dishes with the help of a local host. Enjoy the food you prepare and take home new cooking skills.",

    heroImage:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1800&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1547592180-485a4c8b7a7c?auto=format&fit=crop&w=900&q=85",
    ],

    highlights: [
      {
        icon: Utensils,
        title: "Local Cuisine",
        description: "Discover traditional dishes",
      },
      {
        icon: ShoppingBag,
        title: "Local Ingredients",
        description: "Learn about Sri Lankan spices",
      },
      {
        icon: Camera,
        title: "Hands-on Cooking",
        description: "Prepare your own dishes",
      },
      {
        icon: Compass,
        title: "Local Host",
        description: "Learn from local experts",
      },
    ],

    included: [
      "Cooking ingredients",
      "Cooking equipment",
      "Local instructor",
      "Meal tasting",
    ],

    bring: [
      "Comfortable clothing",
      "Notebook (optional)",
      "Camera",
      "Appetite for discovery",
    ],

    safety: [
      "Follow kitchen instructions",
      "Handle hot equipment carefully",
      "Inform the host about allergies",
      "Keep the cooking area clean",
    ],

    latitude: 7.2906,
    longitude: 80.6337,

    travel: {
      location: "Kandy, Central Province",
      transport:
        "By train from Colombo (2.5–3 hours) | By car (3–4 hours)",
      bestTime: "Available throughout the year",
      tips:
        "Inform your host about dietary requirements or food allergies before the class.",
    },

    relatedIds: [
      "whale-watching-mirissa",
      "safari-udawalawe",
      "sunrise-little-adams-peak",
      "sigiriya-rock-fortress",
    ],
  },
];

// Find an experience by its ID
export const getExperienceById = (id) => {
  if (!id) return undefined;

  return experienceDetails.find(
    (experience) => experience.id === id
  );
};

// Get related experiences
export const getRelatedExperiences = (experience) => {
  if (!experience) return [];

  return experienceDetails.filter(
    (item) =>
      item.id !== experience.id &&
      experience.relatedIds?.includes(item.id)
  );
};

// Get experiences by category
export const getExperiencesByCategory = (category) => {
  if (!category) return experienceDetails;

  const normalizedCategory = category.trim().toLowerCase();

  return experienceDetails.filter(
    (experience) =>
      experience.category.toLowerCase() === normalizedCategory
  );
};
