
import {
  CalendarDays,
  Clock3,
  CloudSun,
  MapPin,
  Leaf,
  Landmark,
  Star,
  TentTree,
  TrainFront,
  Camera,
  Trees,
  Utensils,
  ShieldCheck,
  Bus,
  Footprints,
  Compass,
} from "lucide-react";

export const detailPageContent = {
  labels: {
    save: "Save to Favorites",
    about: "About This Destination",
    attractions: "Top Attractions",
    activities: "Things to Do",
    travel: "Location & How to Get There",
    tips: "Travel Tips",
    related: "Nearby Destinations",
    ctaEyebrow: "Make This Part of Your Journey",
    addToTrip: "Add to My Trip",
    viewMap: "View on Google Maps",
    viewAll: "View all destinations",
    viewAttractions: "View all attractions",
    viewDetails: "View Details",
    bestTime: "Best time to visit",
    duration: "Suggested duration",
    climate: "Climate",
    location: "Location",
  },
};

export const destinationDetails = {
  ella: {
    id: "ella",
    name: "Ella",
    province: "Uva Province",
    country: "Sri Lanka",
    category: "Nature & Mountains",
    heroDescription:
      "Ella is a charming mountain town in Sri Lanka's Uva Province, known for its stunning landscapes, misty mountains, tea plantations and relaxed atmosphere.",
    heroImage:
      "/images/ella2.jpg",
    gallery: [
      {
        image:
          "/images/townview.jpeg",
        alt: "ella town landscape",
      },
      {
        image:
          "/images/ella2.jpg",
        alt: "nine arch around Ella",
      },
      {
        image:
          "/images/trainview.avif",
        alt: " forest landscape",
      },
      {
        image:
          "/images/mountainview.jpeg",
        alt: " a mountain view",
      },
    ],
    quickInfo: [
      {
        icon: CalendarDays,
        title: "Best time to visit",
        value: "Dec – Apr",
        note: "Generally drier weather",
      },
      {
        icon: Clock3,
        title: "Suggested duration",
        value: "2 – 3 days",
        note: "Ideal stay",
      },
      {
        icon: CloudSun,
        title: "Climate",
        value: "18°C – 28°C",
        note: "Mild and pleasant",
      },
      {
        icon: MapPin,
        title: "Location",
        value: "Uva Province",
        note: "View on map",
        link: "https://www.google.com/maps/search/?api=1&query=Ella%2C+Sri+Lanka",
      },
    ],
    overview: {
      title: "About Ella",
      description:
        "Ella is a peaceful mountain village surrounded by tea plantations, waterfalls and dramatic landscapes. It attracts nature lovers for its scenic train rides, hiking trails and relaxed atmosphere. The area is also rich in culture, with nearby temples and local villages that showcase authentic Sri Lankan life.",
      image:
        "/images/trainview.avif",
      features: [
        {
          icon: Leaf,
          title: "Natural Beauty",
          description: "Mountains, waterfalls, tea estates",
        },
        {
          icon: Landmark,
          title: "Cultural Significance",
          description: "Local villages, temples, traditional life",
        },
        {
          icon: Star,
          title: "What Makes It Special",
          description: "Scenic views, train rides, peaceful vibe",
        },
      ],
    },
    attractions: [
      {
        id: "nine-arch-bridge",
        name: "Nine Arches Bridge",
        description:
          "An iconic railway bridge surrounded by lush greenery and beautiful mountain views.",
        image:
          "/images/ninearch.jpg",
        category: "Heritage",
        link: "https://www.google.com/maps/search/?api=1&query=Nine+Arches+Bridge+Ella+Sri+Lanka",
      },
      {
        id: "little-adams-peak",
        name: "Little Adam's Peak",
        description:
          "A short hike with breathtaking panoramic views of Ella and the surrounding valleys.",
        image:
          "/images/littleademspeak.webp",
        category: "Hiking",
        link: "https://www.google.com/maps/search/?api=1&query=Little+Adams+Peak+Ella+Sri+Lanka",
      },
      {
        id: "ella-rock",
        name: "Ella Rock",
        description:
          "A rewarding hike through forest and countryside to a spectacular mountain viewpoint.",
        image:
          "/images/ellarock.jpeg",
        category: "Adventure",
        link: "https://www.google.com/maps/search/?api=1&query=Ella+Rock+Sri+Lanka",
      },
      {
        id: "ravana-falls",
        name: "Ravana Falls",
        description:
          "A picturesque waterfall surrounded by the green hills of the Ella region.",
        image:
          "/images/ravanafall.jpeg",
        category: "Nature",
        link: "https://www.google.com/maps/search/?api=1&query=Ravana+Falls+Sri+Lanka",
      },
    ],
    activities: [
      {
        icon: TentTree,
        title: "Hiking & Trekking",
        description: "Explore scenic trails and mountain peaks",
      },
      {
        icon: TrainFront,
        title: "Scenic Train Journeys",
        description: "Experience Sri Lanka's famous train rides",
      },
      {
        icon: Leaf,
        title: "Tea Plantation Visits",
        description: "Learn about Ceylon tea",
      },
      {
        icon: Camera,
        title: "Photography",
        description: "Capture stunning landscapes",
      },
      {
        icon: Trees,
        title: "Waterfalls",
        description: "Visit hidden and popular waterfalls",
      },
      {
        icon: Utensils,
        title: "Local Food & Culture",
        description: "Enjoy local cuisine and village life",
      },
    ],
    travel: {
      mapImage: "/images/ella3.webp",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Ella+Sri+Lanka",
      routes: [
        {
          icon: TrainFront,
          title: "By Train",
          description: "From Colombo: approximately 7–8 hours",
        },
        {
          icon: Bus,
          title: "By Bus",
          description: "From Colombo: approximately 6–7 hours",
        },
        {
          icon: Compass,
          title: "By Car",
          description: "From Colombo: approximately 5–6 hours",
        },
      ],
    },
    tips: [
      {
        icon: ShieldCheck,
        title: "What to Pack",
        description: "Light clothing, hiking shoes, rain jacket, sunscreen",
      },
      {
        icon: Leaf,
        title: "Local Customs",
        description: "Be respectful at temples and dress modestly",
      },
      {
        icon: ShieldCheck,
        title: "Safety Tips",
        description: "Keep your belongings safe and stay aware of your surroundings",
      },
      {
        icon: Bus,
        title: "Transport Advice",
        description: "Use trains, tuk-tuks or rental vehicles",
      },
    ],
    cta: {
      title: "Make Ella part of your journey",
      description:
        "Save this destination or add it to a personalized Sri Lanka itinerary.",
      image:
        "/images/ella2.jpg",
    },
  },

  
  "galle-fort": {
    id: "galle-fort",
    name: "Galle Fort",
    province: "Southern Province",
    country: "Sri Lanka",
    category: "Culture & Heritage",

    heroDescription:
      "Explore Galle Fort, a historic fortified town on Sri Lanka's southern coast. Founded by the Portuguese in the 16th century and developed extensively under Dutch rule, it is renowned for its stone ramparts, colonial-era streets, historic buildings and beautiful ocean views.",

    // Add these images to your public/images folder.
    heroImage: "/images/fort4.jpeg",
    image: "/images/fort4.jpeg",

    gallery: [
      {
        image: "/images/fort4.jpeg",
        alt: "Historic walls and architecture of Galle Fort",
      },
      {
        image: "/images/fort-lighthouse.jpeg",
        alt: "Galle Lighthouse beside the Indian Ocean",
      },
      {
        image: "/images/fort-ramparts.jpeg",
        alt: "Historic ramparts overlooking the sea",
      },
      {
        image: "/images/fortstreet.jpg",
        alt: "Historic streets and colonial-era buildings",
      },
    ],

    quickInfo: [
      {
        icon: CalendarDays,
        title: "Best time to visit",
        value: "Dec – Apr",
        note: "Generally drier weather",
      },
      {
        icon: Clock3,
        title: "Suggested duration",
        value: "Half day – 1 day",
        note: "Explore the fort on foot",
      },
      {
        icon: CloudSun,
        title: "Climate",
        value: "Warm and tropical",
        note: "Expect coastal humidity",
      },
      {
        icon: MapPin,
        title: "Location",
        value: "Galle, Southern Province",
        note: "View on map",
        link:
          "https://www.google.com/maps/search/?api=1&query=Galle+Fort+Sri+Lanka",
      },
    ],

    overview: {
      title: "About Galle Fort",
      description:
        "Galle Fort is a historic coastal settlement recognized as a UNESCO World Heritage Site in 1988. Its fortifications, bastions, narrow streets and historic buildings reflect the interaction between European architectural traditions and South Asian culture. Today, visitors can explore its heritage streets, discover local shops and cafes, visit historic landmarks, and enjoy views of the Indian Ocean.",
      image: "/images/fort4.jpeg",

      features: [
        {
          icon: Landmark,
          title: "Historic Heritage",
          description:
            "Centuries-old fortifications and colonial-era architecture",
        },
        {
          icon: Leaf,
          title: "Coastal Beauty",
          description:
            "Ocean views, sea breezes and scenic walking routes",
        },
        {
          icon: Star,
          title: "What Makes It Special",
          description:
            "A living historic town with a unique cultural blend",
        },
      ],
    },

    attractions: [
      {
        id: "galle-fort-ramparts",
        name: "Galle Fort Ramparts",
        description:
          "Walk along the historic defensive walls and enjoy views of the ocean, bastions and old town.",
        image: "/images/fort-ramparts.jpeg",
        category: "Heritage",
        link:
          "https://www.google.com/maps/search/?api=1&query=Galle+Fort+Ramparts",
      },
      {
        id: "galle-lighthouse",
        name: "Galle Lighthouse",
        description:
          "See the iconic white lighthouse standing near the fort walls and the coastline.",
        image: "/images/fort-lighthouse.jpeg",
        category: "Landmark",
        link:
          "https://www.google.com/maps/search/?api=1&query=Galle+Lighthouse+Sri+Lanka",
      },
      {
        id: "dutch-reformed-church",
        name: "Dutch Reformed Church",
        description:
          "Visit a historic church associated with the Dutch colonial period and the heritage of the fort.",
        image: "/images/church.jpeg",
        category: "Architecture",
        link:
          "https://www.google.com/maps/search/?api=1&query=Dutch+Reformed+Church+Galle",
      },
      {
        id: "maritime-archaeology-museum",
        name: "National Maritime Archaeology Museum",
        description:
          "Discover exhibits connected with Sri Lanka's maritime history and the historic port of Galle.",
        image: "/images/museum.jpeg",
        category: "Museum",
        link:
          "https://www.google.com/maps/search/?api=1&query=National+Maritime+Archaeology+Museum+Galle",
      },
    ],

    activities: [
      {
        icon: Footprints,
        title: "Walking Tours",
        description:
          "Explore the fort's streets, bastions and historic buildings on foot",
      },
      {
        icon: Camera,
        title: "Photography",
        description:
          "Capture the lighthouse, architecture and coastal scenery",
      },
      {
        icon: Landmark,
        title: "Heritage Exploration",
        description:
          "Discover historic landmarks and colonial-era architecture",
      },
      {
        icon: Utensils,
        title: "Local Food & Cafes",
        description:
          "Enjoy Sri Lankan cuisine and cafes within the old town",
      },
      {
        icon: Leaf,
        title: "Coastal Walks",
        description:
          "Enjoy sea views along the historic fortifications",
      },
      {
        icon: Star,
        title: "Shopping & Local Crafts",
        description:
          "Browse local boutiques, crafts and souvenir shops",
      },
    ],

    travel: {
      mapImage: "/images/fort-lighthouse.jpeg",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=Galle+Fort+Sri+Lanka",

      routes: [
        {
          icon: TrainFront,
          title: "By Train",
          description:
            "Take the coastal railway from Colombo to Galle, then travel to the fort",
        },
        {
          icon: Bus,
          title: "By Bus",
          description:
            "Use coastal bus services to reach Galle town",
        },
        {
          icon: Compass,
          title: "By Car",
          description:
            "Travel south from Colombo via the Southern Expressway or coastal road",
        },
      ],
    },

    tips: [
      {
        icon: ShieldCheck,
        title: "What to Pack",
        description:
          "Comfortable walking shoes, sunscreen, water and light clothing",
      },
      {
        icon: Landmark,
        title: "Respect Heritage Sites",
        description:
          "Respect historic buildings, religious sites and local customs",
      },
      {
        icon: ShieldCheck,
        title: "Safety Tips",
        description:
          "Take care near the ramparts and exposed coastal edges, especially in rough weather",
      },
      {
        icon: Bus,
        title: "Transport Advice",
        description:
          "Walking is convenient inside the fort; use local tuk-tuks for nearby journeys",
      },
    ],

    cta: {
      title: "Make Galle Fort part of your journey",
      description:
        "Discover Sri Lanka's colonial heritage, coastal scenery and historic streets on your next trip.",
      image: "/images/gallefort2.jpeg",
    },
  },

  "kandy": {
  id: "kandy",
  name: "Kandy",
  province: "Central Province",
  country: "Sri Lanka",
  category: "Culture & Heritage",

  heroDescription:
    "Discover Kandy, a historic city surrounded by green hills in Sri Lanka's Central Province. Famous for the Temple of the Sacred Tooth Relic, scenic Kandy Lake, traditional Kandyan culture and nearby botanical gardens, Kandy is one of the country's most important cultural destinations.",

  heroImage: "/images/temple-of-tooth.jpeg",
  image: "/images/temple-of-tooth.jpeg",

  gallery: [
    {
      image: "/images/temple-of-tooth.jpeg",
      alt: "Temple of the Sacred Tooth Relic in Kandy",
    },
    {
      image: "/images/kandy-lake.jpeg",
      alt: "Scenic Kandy Lake surrounded by the city",
    },
    {
      image: "/images/pera-grd.jpeg",
      alt: "Green pathways and tropical plants at Peradeniya Botanical Gardens",
    },
    {
      image: "/images/city-view.jpeg",
      alt: "Panoramic view of Kandy and its surrounding hills",
    },
  ],

  quickInfo: [
    {
      icon: CalendarDays,
      title: "Best time to visit",
      value: "Dec – Apr",
      note: "Often a good period for sightseeing",
    },
    {
      icon: Clock3,
      title: "Suggested duration",
      value: "2 – 3 days",
      note: "Explore the city and nearby attractions",
    },
    {
      icon: CloudSun,
      title: "Climate",
      value: "Tropical highland",
      note: "Warm days with possible rainfall",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Central Province",
      note: "View on map",
      link:
        "https://www.google.com/maps/search/?api=1&query=Kandy+Sri+Lanka",
    },
  ],

  overview: {
    title: "About Kandy",
    description:
      "Kandy is a historic city in Sri Lanka's central highlands and a major centre of Buddhist heritage. The Temple of the Sacred Tooth Relic houses a revered Buddhist relic, while Kandy Lake offers a peaceful setting in the heart of the city. Visitors can discover traditional arts, cultural performances, colonial-era architecture and the nearby Royal Botanical Gardens in Peradeniya. The Sacred City of Kandy is a UNESCO World Heritage Site.",

    image: "/images/kandy2.jpeg",

    features: [
      {
        icon: Landmark,
        title: "Cultural Heritage",
        description:
          "Historic temples, royal heritage and traditional Kandyan culture",
      },
      {
        icon: Leaf,
        title: "Natural Beauty",
        description:
          "Green hills, Kandy Lake and nearby botanical gardens",
      },
      {
        icon: Star,
        title: "What Makes It Special",
        description:
          "A historic city combining Buddhist heritage and scenic landscapes",
      },
    ],
  },

  attractions: [
    {
      id: "temple-of-the-tooth",
      name: "Temple of the Sacred Tooth Relic",
      description:
        "Visit Sri Lanka's renowned Buddhist temple, which preserves the Sacred Tooth Relic of the Buddha and remains an important place of worship.",
      image: "/images/temple-of-tooth.jpeg",
      category: "Religious Heritage",
      link:
        "https://www.google.com/maps/search/?api=1&query=Temple+of+the+Sacred+Tooth+Relic+Kandy",
    },
    {
      id: "kandy-lake",
      name: "Kandy Lake",
      description:
        "Enjoy a walk beside the lake in the city centre, with views of the surrounding hills and nearby historic landmarks.",
      image: "/images/kandy-lake.jpeg",
      category: "Nature",
      link:
        "https://www.google.com/maps/search/?api=1&query=Kandy+Lake+Sri+Lanka",
    },
    {
      id: "royal-botanical-gardens",
      name: "Royal Botanical Gardens, Peradeniya",
      description:
        "Explore extensive landscaped gardens known for their tropical plant collections, orchid displays and impressive avenue of trees.",
      image: "/images/pera-grd.jpeg",
      category: "Gardens",
      link:
        "https://www.google.com/maps/search/?api=1&query=Royal+Botanical+Gardens+Peradeniya",
    },
    {
      id: "bahirawakanda-buddha",
      name: "Bahirawakanda Buddha Statue",
      description:
        "See the large white Buddha statue overlooking Kandy and enjoy elevated views of the surrounding city.",
      image: "/images/bahirawakanda.jpeg",
      category: "Landmark",
      link:
        "https://www.google.com/maps/search/?api=1&query=Bahirawakanda+Buddha+Statue+Kandy",
    },
  ],

  activities: [
    {
      icon: Landmark,
      title: "Cultural Exploration",
      description:
        "Discover historic temples, royal heritage and traditional Kandyan culture",
    },
    {
      icon: Footprints,
      title: "Lakeside Walks",
      description:
        "Walk around Kandy Lake and explore the historic city centre",
    },
    {
      icon: Camera,
      title: "Photography",
      description:
        "Capture temple architecture, lake views and green mountain scenery",
    },
    {
      icon: Star,
      title: "Traditional Dance",
      description:
        "Experience Kandyan dance and traditional Sri Lankan drumming at a cultural performance",
    },
    {
      icon: Trees,
      title: "Garden Visits",
      description:
        "Explore the tropical plant collections at Peradeniya Botanical Gardens",
    },
    {
      icon: Utensils,
      title: "Local Food",
      description:
        "Try Sri Lankan rice and curry, local sweets and traditional refreshments",
    },
  ],

  travel: {
    mapImage: "/images/kandy-map.jpeg",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Kandy+Sri+Lanka",

    routes: [
      {
        icon: TrainFront,
        title: "By Train",
        description:
          "Travel to Kandy Railway Station from Colombo or other connected railway towns. Check the current timetable before departure.",
      },
      {
        icon: Bus,
        title: "By Bus",
        description:
          "Use intercity bus services connecting Kandy with Colombo and other major Sri Lankan towns.",
      },
      {
        icon: Compass,
        title: "By Car",
        description:
          "Travel by road from Colombo or other destinations in Sri Lanka's central highlands.",
      },
    ],
  },

  tips: [
    {
      icon: ShieldCheck,
      title: "What to Pack",
      description:
        "Bring comfortable walking shoes, light clothing, sun protection and an umbrella or rain jacket.",
    },
    {
      icon: Landmark,
      title: "Temple Etiquette",
      description:
        "Dress modestly, cover your shoulders and knees, and follow local rules when visiting religious sites.",
    },
    {
      icon: ShieldCheck,
      title: "Safety Tips",
      description:
        "Stay aware of traffic in busy areas and follow visitor guidance at temples and other attractions.",
    },
    {
      icon: Bus,
      title: "Transport Advice",
      description:
        "Use local buses, tuk-tuks or taxis to travel between the city centre and nearby attractions.",
    },
  ],

  cta: {
    title: "Make Kandy part of your journey",
    description:
      "Experience Sri Lanka's cultural heritage, peaceful lake views and beautiful central highlands on your next trip.",
    image: "/images/kandy-about.jpeg",
  },
},


  sigiriya: {
    id: "sigiriya",
    name: "Sigiriya",
    province: "Central Province",
    country: "Sri Lanka",
    category: "Culture & Heritage",
    heroDescription:
      "Discover the ancient rock fortress of Sigiriya, famous for its remarkable history, landscaped gardens and breathtaking views.",
    heroImage:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1800&q=85",
    gallery: [
      {
        image:
          "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85",
        alt: "Historic architecture",
      },
    ],
    quickInfo: [
      { icon: CalendarDays, title: "Best time to visit", value: "May – Sep", note: "Plan around the weather" },
      { icon: Clock3, title: "Suggested duration", value: "1 – 2 days", note: "Explore the area" },
      { icon: CloudSun, title: "Climate", value: "24°C – 32°C", note: "Warm and tropical" },
      {
        icon: MapPin,
        title: "Location",
        value: "Central Province",
        note: "View on map",
        link: "https://www.google.com/maps/search/?api=1&query=Sigiriya+Sri+Lanka",
      },
    ],
    overview: {
      title: "About Sigiriya",
      description:
        "Sigiriya is one of Sri Lanka's most celebrated heritage destinations. Its monumental rock, ancient remains and surrounding gardens offer a memorable experience for history lovers and curious travellers.",
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1100&q=85",
      features: [
        { icon: Leaf, title: "Natural Beauty", description: "Gardens and tropical scenery" },
        { icon: Landmark, title: "Cultural Significance", description: "Ancient royal history" },
        { icon: Star, title: "What Makes It Special", description: "An iconic rock fortress" },
      ],
    },
    attractions: [
      {
        id: "sigiriya-rock",
        name: "Sigiriya Rock Fortress",
        description: "Climb the famous rock and explore the remains of an ancient royal complex.",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=85",
        category: "Heritage",
        link: "https://www.google.com/maps/search/?api=1&query=Sigiriya+Rock+Fortress",
      },
      {
        id: "pidurangala",
        name: "Pidurangala Rock",
        description: "Enjoy panoramic views across the landscape towards Sigiriya Rock.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
        category: "Nature",
        link: "https://www.google.com/maps/search/?api=1&query=Pidurangala+Rock",
      },
    ],
    activities: [
      { icon: Footprints, title: "Rock Climbing", description: "Explore the famous rock summit" },
      { icon: Camera, title: "Photography", description: "Capture ancient landmarks and views" },
      { icon: Landmark, title: "Heritage Tours", description: "Learn about Sri Lankan history" },
      { icon: Leaf, title: "Nature Walks", description: "Explore gardens and countryside" },
    ],
    travel: {
      mapImage: "",
      mapLink: "https://www.google.com/maps/search/?api=1&query=Sigiriya+Sri+Lanka",
      routes: [
        { icon: Bus, title: "By Bus", description: "Travel via Dambulla" },
        { icon: Compass, title: "By Car", description: "Road access from major cities" },
        { icon: TrainFront, title: "By Train", description: "Train to a nearby town, then transfer" },
      ],
    },
    tips: [
      { icon: ShieldCheck, title: "What to Pack", description: "Water, sun protection and comfortable shoes" },
      { icon: Landmark, title: "Local Customs", description: "Respect cultural and archaeological sites" },
      { icon: ShieldCheck, title: "Safety Tips", description: "Follow marked paths and local guidance" },
      { icon: Bus, title: "Transport Advice", description: "Arrange local transport ahead of time" },
    ],
    cta: {
      title: "Make Sigiriya part of your journey",
      description: "Add this heritage destination to your Sri Lanka itinerary.",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85",
    },
  },
};

export const destinationDetailFallback = {
  id: "destination",
  name: "Sri Lanka",
  province: "Sri Lanka",
  country: "Sri Lanka",
  category: "Explore Sri Lanka",
  heroDescription: "Discover beautiful landscapes, culture and unforgettable experiences across Sri Lanka.",
  heroImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
  gallery: [],
  quickInfo: [],
  overview: {
    title: "About this destination",
    description: "Explore the scenery, culture and local experiences that make this destination special.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85",
    features: [],
  },
  attractions: [],
  activities: [],
  travel: { mapImage: "", mapLink: "https://www.google.com/maps", routes: [] },
  tips: [],
  cta: {
    title: "Make this destination part of your journey",
    description: "Add this destination to your Sri Lanka travel plans.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  },
};

export const relatedDestinationIds = {
  ella: ["sigiriya", "galle-fort" , "kandy"],

  sigiriya: ["ella", "galle-fort" , "kandy"],

  kandy: ["ella", "galle-fort" , "sigiriya"],

  "galle-fort": ["ella",  "sigiriya" ,"kandy"],
};