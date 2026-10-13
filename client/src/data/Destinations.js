
import {
  MapPin,
  Search,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Star,
  LayoutGrid,
  List,
  ChevronDown,
  Compass,
  Map,
  Phone,
  Mail,
  CalendarDays,
  Mountain,
  Waves,
  Trees,
  Landmark,
} from "lucide-react";

export const DestinationIcons = {
  MapPin,
  Search,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Star,
  LayoutGrid,
  List,
  ChevronDown,
  Compass,
  Map,
  Phone,
  Mail,
  CalendarDays,
  Mountain,
  Waves,
  Trees,
  Landmark,
};

export const destinationsContent = {
  hero: {
    breadcrumb: "Home / Destinations",
    title: "Explore Sri Lanka",
    description:
      "Discover beautiful destinations, hidden gems, and unforgettable places across the island.",
  },

  featured: {
    label: "Featured Destination",
    name: "Sigiriya",
    region: "Central Province",
    description:
      "An ancient rock fortress with breathtaking views, rich history and incredible architecture.",
    buttonText: "Explore Destination",
  },

  filters: {
    searchLabel: "Search destinations",
    searchPlaceholder: "e.g. Ella, Galle, Sigiriya...",
    regionLabel: "Region / Province",
    categoryLabel: "Category",
    sortLabel: "Sort by",
    searchButton: "Search",
    allRegions: "All Regions",
    allCategories: "All Categories",
    sortOptions: [
      { label: "Popularity", value: "popularity" },
      { label: "Name (A–Z)", value: "name" },
      { label: "Name (Z–A)", value: "name-desc" },
    ],
  },

  grid: {
    eyebrow: "All destinations",
    title: "Discover Amazing Places",
    detailsButton: "View Details",
    emptyTitle: "No destinations found",
    emptyDescription:
      "Try another search term or change your selected filters.",
    clearButton: "Clear Filters",
    showingText: "Showing",
  },

  regions: {
    eyebrow: "Explore by region",
    title: "Explore Destinations by Region",
    description: "Click a region to filter destinations",
  },

  cta: {
    title: "Ready for your next adventure?",
    description:
      "Choose your favorite places and create a personalized itinerary.",
    buttonText: "Plan Your Trip",
  },
};

export const destinationRegions = [
  {
    name: "Western Province",
    image:
      "src/assets/westernprovince.jpeg",
  },
  {
    name: "Southern Province",
    image:
      "src/assets/southern.jpeg",
  },
  {
    name: "Central Province",
    image:
      "src/assets/central.jpeg",
  },
  {
    name: "Uva Province",
    image:
      "src/assets/uva.jpeg",
  },
  {
    name: "Sabaragamuwa Province",
    image:
      "src/assets/sabaragamuwa.jpeg",
  },
  {
    name: "Northern Province",
    image:
      "src/assets/northern.jpeg",
  },
];

export const destinationCategories = [
  "Mountains",
  "Heritage",
  "Beaches",
  "Culture",
  "Wildlife",
  "Nature",
  "Adventure",
];

export const featuredDestinations = [
  {
    id: "sigiriya",
    name: "Sigiriya",
    region: "Central Province",
    description:
      "An ancient rock fortress with breathtaking views, rich history and incredible architecture.",
    image:
      "src/assets/sigiriya.jpg",
    category: "Heritage",
  },
  {
    id: "ella",
    name: "Ella",
    region: "Uva Province",
    description:
      "Discover misty mountains, scenic railway journeys and beautiful hiking trails.",
    image:
      "src/assets/ella2.jpg",
    category: "Mountains",
  },
  {
    id: "mirissa",
    name: "Mirissa",
    region: "Southern Province",
    description:
      "Relax on tropical beaches, enjoy ocean adventures and explore the southern coast.",
    image:
      "src/assets/mirissa.jpeg",
    category: "Beaches",
  },
  {
    id: "galle-fort",
    name: "Galle Fort",
    region: "Southern Province",
    description:
      "Explore historic streets, colonial architecture and unforgettable coastal views.",
    image:
      "src/assets/gallefort.jpeg",
    category: "Heritage",
  },
];

export const destinationData = [
  {
    id: "ella",
    name: "Ella",
    region: "Uva Province",
    category: "Mountains",
    description: "Mountain views and scenic train rides.",
    image:
      "src/assets/ella2.jpg",
    popularity: 98,
  },
  {
    id: "galle-fort",
    name: "Galle Fort",
    region: "Southern Province",
    category: "Heritage",
    description: "Historic streets and coastal views.",
    image:
      "src/assets/gallefort.jpeg",
    popularity: 96,
  },
  {
    id: "mirissa",
    name: "Mirissa",
    region: "Southern Province",
    category: "Beaches",
    description: "Tropical beaches and ocean activities.",
    image:
      "src/assets/mirissa.jpeg",
    popularity: 94,
  },
  {
    id: "kandy",
    name: "Kandy",
    region: "Central Province",
    category: "Culture",
    description: "Culture, heritage, and scenic hills.",
    image:
      "src/assets/kandy.jpg",
    popularity: 92,
  },
  {
    id: "udawalawe",
    name: "Udawalawe National Park",
    region: "Uva Province",
    category: "Wildlife",
    description: "Amazing wildlife and safari experiences.",
    image:
      "src/assets/udawalawa.jpg",
    popularity: 90,
  },
  {
    id: "sinharaja",
    name: "Sinharaja Forest Reserve",
    region: "Sabaragamuwa Province",
    category: "Nature",
    description: "Rainforest, biodiversity and nature trails.",
    image:
      "src/assets/sinharaja.jpeg",
    popularity: 88,
  },
  {
    id: "arugam-bay",
    name: "Arugam Bay",
    region: "Eastern Province",
    category: "Adventure",
    description: "Surfing, beaches and laid-back vibes.",
    image:
      "src/assets/arugambay.jpg",
    popularity: 86,
  },
  {
    id: "nine-arch-bridge",
    name: "Nine Arch Bridge",
    region: "Uva Province",
    category: "Heritage",
    description: "Iconic views and stunning landscapes.",
    image:
      "src/assets/ninearch.jpg",
    popularity: 84,
  },
];

export const destinationFilterOptions = {
  regions: [
    "Western Province",
    "Southern Province",
    "Central Province",
    "Uva Province",
    "Sabaragamuwa Province",
    "Northern Province",
    "Eastern Province",
    "North Western Province",
    "North Central Province",
  ],
  categories: destinationCategories,
};

export const tripPlanningContent = {
  title: "Plan your Sri Lankan adventure",
  description: "Explore places you love and organize your next journey.",
  buttonText: "Plan Your Trip",
};
