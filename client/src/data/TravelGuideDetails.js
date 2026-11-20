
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

import galleFortGuide from "../assets/TravelGuidePage/galle-fort-guide.jpeg";
import nuwaraEliyaGuide from "../assets/TravelGuidePage/nuwaraeliya-guide.webp";
import yalaGuide from "../assets/TravelGuidePage/yala-guide.jpeg";
import arugamBayGuide from "../assets/TravelGuidePage/arugambay-guide.jpeg";
import anuradhapuraGuide from "../assets/TravelGuidePage/anuradhapura-guide.jpeg";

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


  
  galle: createGuide({
    slug: "galle",
    category: "History & Culture",
    title: "Complete Travel Guide to Galle Fort",
    highlight: "Discover Sri Lanka's Historic Coastal Fortress",
    description:
      "Explore colonial architecture, historic streets, ocean views, museums and charming cafés inside Galle Fort.",
    date: "Nov 18, 2026",
    readTime: "8 min read",
    location: "Galle, Southern Province",
    image: galleFortGuide,
    introduction:
      "Galle Fort is one of Sri Lanka's most fascinating historical destinations. This UNESCO World Heritage Site combines Portuguese and Dutch colonial architecture, narrow streets, museums, boutique shops and beautiful ocean views. Visitors can explore its historic buildings while enjoying the relaxed atmosphere of this coastal town.",
    introductionImage: galleFortGuide,
    introductionCaption: "The historic architecture and coastal beauty of Galle Fort",
    bestTime:
      "December to April is generally a favourable period to visit Galle, with relatively dry weather along the southern coast. Early mornings and late afternoons are ideal for walking around the fort and enjoying the ocean views.",
    transportation:
      "Galle Fort can be reached by train, bus or private vehicle from Colombo and other southern destinations. The coastal railway offers a scenic journey. Once inside the fort, walking is the best way to explore its narrow streets and historical attractions.",
    budget:
      "Walking around the fort and enjoying its coastal views are generally free. Additional expenses may include museum entrance fees, meals, shopping, accommodation and transport. Boutique hotels and restaurants inside the fort may cost more than options outside it.",
    travelTips: [
      "Wear comfortable shoes for walking around the fort.",
      "Visit the lighthouse and ramparts in the late afternoon.",
      "Carry drinking water and sun protection.",
      "Explore smaller streets to discover local shops and cafés.",
      "Respect historical buildings and protected structures.",
      "Check museum opening times before visiting.",
    ],
    mistakes: [
      "Visiting only the lighthouse without exploring the fort.",
      "Walking during midday heat without enough water.",
      "Assuming every historical building is open to visitors.",
      "Not allowing enough time to explore the museums.",
      "Ignoring local traffic on shared streets.",
    ],
    recommendations:
      "Start near the main entrance and explore the historic streets before visiting the lighthouse. Walk along the fort ramparts, discover local cafés and enjoy the sunset over the Indian Ocean. If you have extra time, combine your visit with nearby Unawatuna Beach.",
    quickInfo: commonQuickInfo,
  }),

  "nuwara-eliya": createGuide({
    slug: "nuwara-eliya",
    category: "Nature & Hill Country",
    title: "The Complete Nuwara Eliya Travel Guide",
    highlight: "Discover Sri Lanka's Little England",
    description:
      "Explore cool mountain weather, tea plantations, waterfalls, gardens and beautiful hill-country landscapes.",
    date: "Nov 18, 2026",
    readTime: "9 min read",
    location: "Nuwara Eliya, Central Province",
    image: nuwaraEliyaGuide,
    introduction:
      "Nuwara Eliya is a beautiful hill-country destination surrounded by green tea plantations, misty mountains and waterfalls. Often called Little England, the town is known for its cool climate, colonial-style architecture and peaceful atmosphere. Visitors can enjoy Gregory Lake, Victoria Park, tea factory tours and nearby natural attractions.",
    introductionImage: nuwaraEliyaGuide,
    introductionCaption: "The beautiful tea plantations and mountain scenery of Nuwara Eliya",
    bestTime:
      "February to April is a popular period to visit Nuwara Eliya because the weather is often relatively pleasant. The town can also be visited throughout the year, but rain and mist are possible. The April festive season is particularly busy, so accommodation should be booked early.",
    transportation:
      "Nuwara Eliya can be reached by bus, private vehicle or train followed by road transport from Nanu Oya Railway Station. The train journey through the hill country is a memorable experience. Tuk-tuks and hired vehicles are useful for visiting attractions outside the town centre.",
    budget:
      "Nuwara Eliya offers accommodation and activities for different budgets. Public parks and town walks can be inexpensive, while boat rides, tea experiences, guided tours and private transport require additional spending. Prices may increase during holidays and peak travel periods.",
    travelTips: [
      "Carry warm clothing because temperatures can drop at night.",
      "Keep a raincoat or umbrella for changing weather.",
      "Visit a tea factory to learn about Ceylon tea production.",
      "Explore Gregory Lake and Victoria Park.",
      "Start early when visiting waterfalls and distant attractions.",
      "Book accommodation early during busy holiday periods.",
    ],
    mistakes: [
      "Travelling without warm clothes.",
      "Assuming the weather will remain sunny all day.",
      "Trying to visit too many distant attractions in one day.",
      "Not checking road conditions before travelling.",
      "Forgetting that some attractions have separate entrance fees.",
    ],
    recommendations:
      "Spend your first day exploring Nuwara Eliya town, Gregory Lake and Victoria Park. On the next day, visit a tea plantation and explore nearby waterfalls. If you have more time, consider combining your visit with Horton Plains National Park. A relaxed itinerary will help you enjoy the hill-country atmosphere.",
    quickInfo: commonQuickInfo,
  }),

  yala: createGuide({
    slug: "yala",
    category: "Wildlife & Adventure",
    title: "Yala National Park Travel Guide",
    highlight: "Experience Sri Lanka's Incredible Wildlife",
    description:
      "Plan your Yala safari adventure with information about wildlife, safari experiences, seasons and essential visitor tips.",
    date: "Nov 18, 2026",
    readTime: "10 min read",
    location: "Yala, Southern and Uva Provinces",
    image: yalaGuide,
    introduction:
      "Yala National Park is one of Sri Lanka's best-known wildlife destinations. The park features dry forests, grasslands, lagoons and coastal habitats. It is famous for its leopard population and also provides opportunities to observe elephants, crocodiles, deer, monkeys and numerous bird species. A safari offers an exciting opportunity to experience Sri Lanka's natural environment.",
    introductionImage: yalaGuide,
    introductionCaption: "A wildlife safari experience in Yala National Park",
    bestTime:
      "February to July is often considered a useful period for safari planning because animals may gather near water sources during drier conditions. Wildlife sightings depend on weather and animal movement. Some park blocks have seasonal closures, so check current park announcements before travelling.",
    transportation:
      "Visitors commonly travel to Yala through Tissamaharama, Kataragama or nearby towns. Buses, private vehicles and taxis can be used to reach these areas. Safari jeeps operated by local providers are used for game drives inside the national park. Arrange your safari with a responsible operator.",
    budget:
      "The total cost depends on park entrance charges, jeep hire, guide services, group size, accommodation and transport. Shared safaris may reduce individual costs, while private jeep experiences can be more expensive. Confirm current official park fees before your visit.",
    travelTips: [
      "Choose a responsible safari operator.",
      "Book your safari in advance during busy periods.",
      "Wear comfortable clothing in neutral colours.",
      "Carry water, sun protection and a camera.",
      "Follow your guide's instructions throughout the safari.",
      "Maintain a safe distance from wild animals.",
      "Avoid making loud noises or disturbing wildlife.",
    ],
    mistakes: [
      "Expecting guaranteed leopard sightings.",
      "Asking drivers to approach animals too closely.",
      "Ignoring park regulations and safety instructions.",
      "Not checking seasonal park closures.",
      "Choosing a safari only because it is the cheapest option.",
    ],
    recommendations:
      "Plan an early-morning or afternoon safari with an experienced guide. Keep realistic expectations because wildlife sightings are never guaranteed. Consider staying in Tissamaharama to reduce early-morning travel. Remember that protecting wildlife is more important than getting a close photograph.",
    quickInfo: commonQuickInfo,
  }),

  "arugam-bay": createGuide({
    slug: "arugam-bay",
    category: "Beach & Adventure",
    title: "Arugam Bay Complete Travel Guide",
    highlight: "Discover Sri Lanka's Surfing Paradise",
    description:
      "Explore surfing beaches, coastal experiences, lagoon tours, local food and travel tips for Arugam Bay.",
    date: "Nov 18, 2026",
    readTime: "8 min read",
    location: "Arugam Bay, Eastern Province",
    image: arugamBayGuide,
    introduction:
      "Arugam Bay is a popular coastal destination on Sri Lanka's eastern coast, best known for its surfing culture, relaxed atmosphere and beautiful beaches. It attracts international surfers as well as travellers looking for a peaceful beach holiday. Beyond surfing, visitors can enjoy lagoon tours, nearby wildlife areas and local restaurants.",
    introductionImage: arugamBayGuide,
    introductionCaption: "The beautiful coastline and surfing atmosphere of Arugam Bay",
    bestTime:
      "The main surfing season generally runs from around April to October, when conditions are often favourable along the eastern coast. Outside this period, weather and sea conditions can be less predictable. Check local surf and weather conditions before entering the sea.",
    transportation:
      "Arugam Bay can be reached by road from Colombo and other major cities. Travellers commonly use long-distance buses, private vehicles or hired transport. Pottuvil is the nearest major town, and tuk-tuks are commonly used for local journeys.",
    budget:
      "Arugam Bay has options for backpackers, surfers and travellers seeking comfortable accommodation. Costs vary depending on surfboard rental, lessons, accommodation, meals, transport and lagoon tours. Compare prices and check which services operate during your travel season.",
    travelTips: [
      "Check surf conditions before entering the water.",
      "Choose a surf spot suitable for your experience level.",
      "Use sunscreen and stay hydrated.",
      "Consider lessons from a qualified local surf instructor.",
      "Respect local communities and beach environments.",
      "Carry some cash for small local businesses.",
      "Arrange long-distance transport in advance.",
    ],
    mistakes: [
      "Trying difficult surf breaks without enough experience.",
      "Ignoring strong currents and local sea conditions.",
      "Not checking seasonal weather before booking.",
      "Underestimating travel time from Colombo.",
      "Leaving valuables unattended on the beach.",
    ],
    recommendations:
      "Spend your days enjoying the beaches and exploring the local surf scene. Beginners can take lessons with a qualified instructor, while experienced surfers can choose suitable breaks based on current conditions. Include a lagoon tour or a visit to nearby attractions if time allows. Arugam Bay is best enjoyed at a relaxed pace.",
    quickInfo: commonQuickInfo,
  }),

  anuradhapura: createGuide({
    slug: "anuradhapura",
    category: "History & Culture",
    title: "Anuradhapura Ancient City Travel Guide",
    highlight: "Explore Sri Lanka's Ancient Kingdom",
    description:
      "Discover ancient stupas, sacred sites, historic monasteries and the cultural heritage of Anuradhapura.",
    date: "Nov 18, 2026",
    readTime: "10 min read",
    location: "Anuradhapura, North Central Province",
    image: anuradhapuraGuide,
    introduction:
      "Anuradhapura is one of Sri Lanka's most important historical and cultural destinations. As the island's first ancient capital, it contains remarkable archaeological remains, enormous stupas, ancient monasteries, reservoirs and sacred religious sites. The city is also home to the sacred Jaya Sri Maha Bodhi. Exploring Anuradhapura provides a fascinating look into the architecture, religion and engineering of ancient Sri Lankan civilisation.",
    introductionImage: anuradhapuraGuide,
    introductionCaption: "The ancient Buddhist heritage and architecture of Anuradhapura",
    bestTime:
      "December to March is often a comfortable period for sightseeing, although Anuradhapura can be visited throughout the year. Daytime temperatures can be high, so early mornings and late afternoons are recommended for outdoor visits. Check local weather conditions before travelling.",
    transportation:
      "Anuradhapura is accessible by train and bus from Colombo and other major towns. Private vehicles are another convenient option for visitors exploring several archaeological locations. Because the historical sites are spread across a large area, bicycles, tuk-tuks and hired vehicles are useful for getting around.",
    budget:
      "The cost depends on transport, accommodation, meals and archaeological site entrance charges. Some sacred locations have different entry arrangements from museums and protected archaeological attractions. Confirm current entrance fees and ticket requirements before visiting.",
    travelTips: [
      "Wear modest clothing when visiting sacred religious places.",
      "Remove footwear and headwear where required by local customs.",
      "Carry water and sun protection for outdoor sightseeing.",
      "Start early to explore major attractions before midday heat.",
      "Consider hiring a local guide to understand the history.",
      "Allow enough time for the large archaeological area.",
      "Respect religious activities and worshippers.",
    ],
    mistakes: [
      "Trying to visit every attraction without planning a route.",
      "Ignoring dress requirements at sacred places.",
      "Underestimating distances between archaeological sites.",
      "Exploring during the hottest hours without breaks.",
      "Touching or damaging ancient structures.",
    ],
    recommendations:
      "Begin your visit with the sacred Jaya Sri Maha Bodhi and nearby historical sites. Continue to major monuments such as Ruwanwelisaya, Jetavanaramaya and Abhayagiriya. Allow time to explore the archaeological museum and ancient reservoirs. If you have extra time, combine Anuradhapura with Mihintale for a more complete heritage experience.",
    quickInfo: commonQuickInfo,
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
