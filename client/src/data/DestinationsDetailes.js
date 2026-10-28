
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
  Waves,
  Ship,
  Wind,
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
      mapImage: "/images/ella-map.jpeg",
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
      mapImage: "/images/galle-fort-map.jpeg",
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
    mapImage: "/images/kandy-map2.jpeg",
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


"mirissa": {
  id: "mirissa",
  name: "Mirissa",
  province: "Southern Province",
  country: "Sri Lanka",
  category: "Beaches & Coastal",

  heroDescription:
    "Discover Mirissa, a beautiful coastal town on Sri Lanka's southern coast. Famous for its golden sandy beach, turquoise waters, whale-watching excursions, surfing opportunities and picturesque Coconut Tree Hill, Mirissa is a popular destination for beach lovers and ocean adventures.",

  heroImage: "/images/mirissa.jpeg",
  image: "/images/mirissa.jpeg",

  gallery: [
    {
      image: "/images/mirissa.jpeg",
      alt: "Golden sandy beach and turquoise sea in Mirissa",
    },
    {
      image: "/images/mirissa-beach.jpeg",
      alt: "Mirissa Beach with palm trees and coastal scenery",
    },
    {
      image: "/images/mirissa-sunset.jpeg",
      alt: "sunset overlooking the Indian Ocean at Coconut Tree Hill",
    },
    {
      image: "/images/parrot-rock.jpeg",
      alt: "Rocky coastal scenery near Mirissa Beach",
    },
  ],

  quickInfo: [
    {
      icon: CalendarDays,
      title: "Best time to visit",
      value: "Nov – Apr",
      note: "Generally favourable for southern-coast beach activities",
    },
    {
      icon: Clock3,
      title: "Suggested duration",
      value: "2 – 3 days",
      note: "Enjoy the beach, coastal scenery and nearby attractions",
    },
    {
      icon: CloudSun,
      title: "Climate",
      value: "Tropical coastal",
      note: "Warm and humid throughout the year",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Matara District",
      note: "View on map",
      link:
        "https://www.google.com/maps/search/?api=1&query=Mirissa+Sri+Lanka",
    },
  ],

  overview: {
    title: "About Mirissa",
    description:
      "Mirissa is a popular beach town in Matara District, Southern Province, Sri Lanka. Its crescent-shaped beach, palm-lined coastline and clear ocean waters attract visitors throughout the year. The area is well known for seasonal whale-watching excursions, surfing, swimming when sea conditions are safe, and relaxing by the beach. Nearby highlights include Coconut Tree Hill and Parrot Rock. Mirissa is also a convenient base for exploring other destinations along Sri Lanka's southern coast.",

    image: "/images/mirissa-view.jpeg",

    features: [
      {
        icon: Waves,
        title: "Beach & Ocean",
        description:
          "Relax on the sandy beach, enjoy coastal scenery and explore the Indian Ocean",
      },
      {
        icon: Leaf,
        title: "Tropical Beauty",
        description:
          "Discover palm-lined shores, scenic viewpoints and beautiful coastal landscapes",
      },
      {
        icon: Star,
        title: "What Makes It Special",
        description:
          "A lively southern beach destination known for ocean experiences and sunsets",
      },
    ],
  },

  attractions: [
    {
      id: "mirissa-beach",
      name: "Mirissa Beach",
      description:
        "Enjoy the town's famous sandy beach, relax beside the Indian Ocean and explore the nearby cafés and coastal restaurants. Swimming and surfing conditions depend on the season, waves and currents, so follow local safety advice.",
      image: "/images/mirissa-beach.jpeg",
      category: "Beach",
      link:
        "https://www.google.com/maps/search/?api=1&query=Mirissa+Beach+Sri+Lanka",
    },
    {
      id: "coconut-tree-hill",
      name: "Coconut Tree Hill",
      description:
        "Visit this picturesque coastal viewpoint known for its rows of coconut palms overlooking the ocean. It is a popular place for photography and enjoying views of the southern coastline.",
      image: "/images/coconut-tree-hill.jpeg",
      category: "Scenic Viewpoint",
      link:
        "https://www.google.com/maps/search/?api=1&query=Coconut+Tree+Hill+Mirissa",
    },
    {
      id: "parrot-rock",
      name: "Parrot Rock",
      description:
        "Explore the small rocky outcrop near Mirissa Beach for elevated coastal views. Access can depend on tides, waves and sea conditions, so take care and avoid crossing when conditions are unsafe.",
      image: "/images/parrot-rock.jpeg",
      category: "Nature & Viewpoint",
      link:
        "https://www.google.com/maps/search/?api=1&query=Parrot+Rock+Mirissa",
    },
    {
      id: "whale-watching-mirissa",
      name: "Whale Watching",
      description:
        "Join a responsible, licensed boat excursion during the suitable season to look for blue whales and other marine wildlife in the waters off the southern coast. Sightings are not guaranteed, and operators should follow responsible wildlife-viewing practices.",
      image: "/images/whale-watch.jpeg",
      category: "Ocean Adventure",
      link:
        "https://www.google.com/maps/search/?api=1&query=Whale+Watching+Mirissa",
    },
  ],

  activities: [
    {
      icon: Waves,
      title: "Beach Relaxation",
      description:
        "Spend time on the sandy beach and enjoy the tropical coastal atmosphere",
    },
    {
      icon: Ship,
      title: "Whale Watching",
      description:
        "Look for whales and other marine wildlife on a seasonal boat excursion",
    },
    {
      icon: Camera,
      title: "Coastal Photography",
      description:
        "Capture ocean views, palm trees, colourful sunsets and scenic beaches",
    },
    {
      icon: Wind,
      title: "Surfing",
      description:
        "Enjoy surfing when seasonal waves and local sea conditions are suitable",
    },
    {
      icon: Footprints,
      title: "Coastal Walks",
      description:
        "Explore the shoreline and visit nearby scenic viewpoints",
    },
    {
      icon: Utensils,
      title: "Local Food",
      description:
        "Try Sri Lankan rice and curry, fresh seafood and local tropical fruit",
    },
  ],

  travel: {
    mapImage: "/images/mirissa-map.jpeg",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mirissa+Sri+Lanka",

    routes: [
      {
        icon: TrainFront,
        title: "By Train",
        description:
          "Travel on the coastal railway to Weligama Railway Station, then continue to Mirissa by tuk-tuk, taxi or other local transport. Check current train schedules before travelling.",
      },
      {
        icon: Bus,
        title: "By Bus",
        description:
          "Use southern-coast bus services connecting Mirissa with Matara, Galle and other towns. Routes and departure times vary, so check the latest local timetable.",
      },
      {
        icon: Compass,
        title: "By Car",
        description:
          "Travel by road from Colombo or other southern destinations. The Southern Expressway can help with part of the journey, followed by local roads to Mirissa.",
      },
    ],
  },

  tips: [
    {
      icon: ShieldCheck,
      title: "What to Pack",
      description:
        "Bring light clothing, sunscreen, a hat, swimwear, drinking water and comfortable footwear",
    },
    {
      icon: Waves,
      title: "Ocean Safety",
      description:
        "Check local sea conditions before swimming or surfing and follow lifeguard advice. Waves and currents can be dangerous.",
    },
    {
      icon: ShieldCheck,
      title: "Responsible Whale Watching",
      description:
        "Choose responsible operators who maintain appropriate distances from marine wildlife and follow local regulations",
    },
    {
      icon: Bus,
      title: "Transport Advice",
      description:
        "Use local tuk-tuks, buses or taxis to visit nearby beaches and coastal attractions. Confirm fares before travelling.",
    },
  ],

  cta: {
    title: "Make Mirissa part of your journey",
    description:
      "Experience Sri Lanka's southern coastline, relax on golden beaches and discover the beauty of the Indian Ocean in Mirissa.",
    image: "/images/mirissa3.jpeg",
  },
},


"sigiriya": {
  id: "sigiriya",
  name: "Sigiriya",
  province: "Central Province",
  country: "Sri Lanka",
  category: "Culture & Heritage",

  heroDescription:
    "Explore Sigiriya, an ancient rock fortress rising above the surrounding plains of Sri Lanka. Known as Lion Rock, Sigiriya features remarkable ancient ruins, landscaped water gardens, frescoes and impressive views from the summit. It is one of Sri Lanka's most famous historical and archaeological destinations.",

  heroImage: "/images/sigiriya-hero-2.jpeg",
  image: "/images/sigiriya-hero-2.jpeg",

  gallery: [
    {
      image: "/images/sigiriya-hero-2.jpeg",
      alt: "Sigiriya Rock Fortress rising above the surrounding landscape",
    },
    {
      image: "/images/sigiriya-hero-3.jpeg",
      alt: "Pidurangala Rock overlooking Sigiriya",
    },
    {
      image: "/images/sigiriya-hero-1.jpeg",
      alt: "Atraditionala dancers and Sigiriya",
    },
    {
      image: "/images/sigiriya-hero-4.jpeg",
      alt: "Panoramic view of the forests and plains around Sigiriya",
    },
  ],

  quickInfo: [
    {
      icon: CalendarDays,
      title: "Best time to visit",
      value: "Jan – Apr",
      note: "Often a good period for sightseeing and climbing",
    },
    {
      icon: Clock3,
      title: "Suggested duration",
      value: "1 – 2 days",
      note: "Explore the fortress and nearby attractions",
    },
    {
      icon: CloudSun,
      title: "Climate",
      value: "Tropical",
      note: "Warm weather throughout the year",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Matale District",
      note: "View on map",
      link:
        "https://www.google.com/maps/search/?api=1&query=Sigiriya+Sri+Lanka",
    },
  ],

  overview: {
    title: "About Sigiriya",
    description:
      "Sigiriya is an ancient rock fortress and archaeological site in Sri Lanka's Central Province, near Dambulla. Rising approximately 200 metres above the surrounding landscape, the massive rock is famous for its fifth-century royal palace ruins, impressive water gardens, landscaped terraces, frescoes and the monumental Lion's Paw entrance. The site reflects the engineering, architecture and artistic achievements of ancient Sri Lanka. Sigiriya is recognised as a UNESCO World Heritage Site.",

    image: "/images/sigiri-girls.jpg",

    features: [
      {
        icon: Landmark,
        title: "Historical Heritage",
        description:
          "Explore ancient palace ruins, rock fortifications and historic frescoes",
      },
      {
        icon: Leaf,
        title: "Natural Beauty",
        description:
          "Discover tropical forests, landscaped gardens and surrounding countryside",
      },
      {
        icon: Star,
        title: "What Makes It Special",
        description:
          "A remarkable ancient fortress built on a towering natural rock",
      },
    ],
  },

  attractions: [
    {
      id: "sigiriya-rock-fortress",
      name: "Sigiriya Rock Fortress",
      description:
        "Climb the famous Lion Rock and explore the remains of an ancient royal palace, historic frescoes, landscaped terraces and the impressive Lion's Paw entrance. Enjoy panoramic views of the surrounding forests and countryside from the summit.",
      image: "/images/sigiriya-hero-2.jpeg",
      category: "Historical Heritage",
      link:
        "https://www.google.com/maps/search/?api=1&query=Sigiriya+Rock+Fortress",
    },
    {
      id: "pidurangala-rock",
      name: "Pidurangala Rock",
      description:
        "Hike to the summit of Pidurangala Rock for spectacular views of Sigiriya and the surrounding landscape. The trail includes forest paths, historic religious remains and a final rocky climb.",
      image: "/images/pidurangala.webp",
      category: "Nature & Adventure",
      link:
        "https://www.google.com/maps/search/?api=1&query=Pidurangala+Rock",
    },
    {
      id: "sigiriya-water-gardens",
      name: "Sigiriya Water Gardens",
      description:
        "Walk through the ancient landscaped gardens featuring pools, water channels, fountains and carefully planned garden spaces that demonstrate the engineering of the historic site.",
      image: "/images/water-garden.jpeg",
      category: "Historical Gardens",
      link:
        "https://www.google.com/maps/search/?api=1&query=Sigiriya+Water+Gardens",
    },
    {
      id: "dambulla-cave-temple",
      name: "Dambulla Cave Temple",
      description:
        "Visit the historic Buddhist cave temple near Dambulla, known for its cave shrines, Buddha statues and extensive religious paintings. It is a popular cultural attraction to combine with a visit to Sigiriya.",
      image: "/images/dambulla-cave.jpeg",
      category: "Religious Heritage",
      link:
        "https://www.google.com/maps/search/?api=1&query=Dambulla+Cave+Temple",
    },
  ],

  activities: [
    {
      icon: Landmark,
      title: "Historical Exploration",
      description:
        "Discover the ancient palace ruins, Lion's Paw entrance and archaeological features of Sigiriya",
    },
    {
      icon: Footprints,
      title: "Rock Climbing",
      description:
        "Climb Sigiriya Rock using the established visitor stairways and explore its summit",
    },
    {
      icon: Camera,
      title: "Photography",
      description:
        "Capture panoramic views of the rock fortress, gardens and surrounding countryside",
    },
    {
      icon: Star,
      title: "Sunrise Views",
      description:
        "Visit Pidurangala Rock early in the morning for beautiful views of Sigiriya",
    },
    {
      icon: Trees,
      title: "Nature Exploration",
      description:
        "Enjoy the tropical forests, ancient gardens and natural scenery around Sigiriya",
    },
    {
      icon: Utensils,
      title: "Local Food",
      description:
        "Try Sri Lankan rice and curry, traditional meals and refreshments at local restaurants",
    },
  ],

  travel: {
    mapImage: "/images/sigiriya-map.jpeg",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Sigiriya+Sri+Lanka",

    routes: [
      {
        icon: TrainFront,
        title: "By Train",
        description:
          "There is no railway station directly at Sigiriya. Visitors can travel by train to a suitable nearby railway town and continue by road. Check railway connections and transport availability before departure.",
      },
      {
        icon: Bus,
        title: "By Bus",
        description:
          "Travel by bus to Dambulla and continue to Sigiriya using local bus services or a tuk-tuk. Bus connections and departure times may vary, so check the current schedule before travelling.",
      },
      {
        icon: Compass,
        title: "By Car",
        description:
          "Travel by road from Colombo, Kandy or Dambulla. Sigiriya is located near Dambulla in Matale District, and private vehicles, taxis and tuk-tuks can be used to reach the attraction.",
      },
    ],
  },

  tips: [
    {
      icon: ShieldCheck,
      title: "What to Pack",
      description:
        "Bring comfortable walking shoes, drinking water, sun protection, light clothing and a hat for the climb",
    },
    {
      icon: Landmark,
      title: "Cultural Etiquette",
      description:
        "Dress modestly when visiting religious sites and follow the instructions of site staff",
    },
    {
      icon: ShieldCheck,
      title: "Safety Tips",
      description:
        "Start the climb early to avoid the midday heat, follow marked paths and take care on steep steps",
    },
    {
      icon: Bus,
      title: "Transport Advice",
      description:
        "Arrange transport between Sigiriya, Dambulla and nearby attractions in advance if you plan to visit several places in one day",
    },
  ],

  cta: {
    title: "Make Sigiriya part of your journey",
    description:
      "Discover Sri Lanka's ancient history, climb the famous Lion Rock and enjoy the remarkable landscapes of the Cultural Triangle.",
    image: "/images/sigiriya-1.jpg",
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
  heroImage: "",
  gallery: [],
  quickInfo: [],
  overview: {
    title: "About this destination",
    description: "Explore the scenery, culture and local experiences that make this destination special.",
    image: "",
    features: [],
  },
  attractions: [],
  activities: [],
  travel: { mapImage: "", mapLink: "https://www.google.com/maps", routes: [] },
  tips: [],
  cta: {
    title: "Make this destination part of your journey",
    description: "Add this destination to your Sri Lanka travel plans.",
    image: "",
  },
};

export const relatedDestinationIds = {
  ella: ["sigiriya", "galle-fort" , "kandy","mirissa"],

  sigiriya: ["ella", "galle-fort" , "kandy","mirissa"],

  kandy: ["ella", "galle-fort" , "sigiriya","mirissa"],

  mirissa: ["ella", "galle-fort" , "sigiriya","kandy"],

  "galle-fort": ["ella",  "sigiriya" ,"kandy","mirissa"],
};