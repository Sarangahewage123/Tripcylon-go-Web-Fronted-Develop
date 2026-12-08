
import {
  Leaf,
  Landmark,
  Mountain,
  Waves,
  MapPin,
  CalendarDays,
  Compass,
  Heart,
  Star,
  List,
  Map,
  Search,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Phone,
  Mail,
} from "lucide-react";

// Destination images
import sigiriyaImage from "../assets/sigiriya.jpg";
import ellaImage from "../assets/ella2.jpg";
import mirissaImage from "../assets/mirissa.jpeg";
import galleFortImage from "../assets/gallefort.jpeg";
import kandyImage from "../assets/kandy.jpg";
import udawalaweImage from "../assets/udawalawa.jpg";
import sinharajaImage from "../assets/sinharaja.jpeg";
import arugamBayImage from "../assets/arugambay.jpg";
import nineArchImage from "../assets/ninearch.jpg";
import heroImage from "../assets/destinationhero.jpeg";

// Region images
import westernImage from "../assets/westernprovince.jpeg";
import southernImage from "../assets/southern.jpeg";
import centralImage from "../assets/central.jpeg";
import uvaImage from "../assets/uva.jpeg";
import sabaragamuwaImage from "../assets/sabaragamuwa.jpeg";
import northernImage from "../assets/northern.jpeg";

export const DestinationIcons = {
  MapPin,
  Search,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Star,
  LayoutGrid: List,
  List,
  ChevronDown,
  Compass,
  Map,
  Phone,
  Mail,
  CalendarDays,
  Mountain,
  Waves,
  Trees: Leaf,
  Landmark,
};

export const destinationsContent = {
  hero: {
    breadcrumb: "Home / Destinations",
    title: "Explore Sri Lanka",
    description:
      "Discover beautiful destinations, hidden gems, and unforgettable places across the island.",
    image: heroImage,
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
    image: westernImage,
  },
  {
    name: "Southern Province",
    image: southernImage,
  },
  {
    name: "Central Province",
    image: centralImage,
  },
  {
    name: "Uva Province",
    image: uvaImage,
  },
  {
    name: "Sabaragamuwa Province",
    image: sabaragamuwaImage,
  },
  {
    name: "Northern Province",
    image: northernImage,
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
    image: sigiriyaImage,
    category: "Heritage",
  },
  {
    id: "ella",
    name: "Ella",
    region: "Uva Province",
    description:
      "Discover misty mountains, scenic railway journeys and beautiful hiking trails.",
    image: ellaImage,
    category: "Mountains",
  },
  {
    id: "mirissa",
    name: "Mirissa",
    region: "Southern Province",
    description:
      "Relax on tropical beaches, enjoy ocean adventures and explore the southern coast.",
    image: mirissaImage,
    category: "Beaches",
  },
  {
    id: "galle-fort",
    name: "Galle Fort",
    region: "Southern Province",
    description:
      "Explore historic streets, colonial architecture and unforgettable coastal views.",
    image: galleFortImage,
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
    image: ellaImage,
    popularity: 98,
  },
  {
    id: "galle-fort",
    name: "Galle Fort",
    region: "Southern Province",
    category: "Heritage",
    description: "Historic streets and coastal views.",
    image: galleFortImage,
    popularity: 96,
  },
  {
    id: "mirissa",
    name: "Mirissa",
    region: "Southern Province",
    category: "Beaches",
    description: "Tropical beaches and ocean activities.",
    image: mirissaImage,
    popularity: 94,
  },
  {
    id: "kandy",
    name: "Kandy",
    region: "Central Province",
    category: "Culture",
    description: "Culture, heritage, and scenic hills.",
    image: kandyImage,
    popularity: 92,
  },
  {
    id: "udawalawe",
    name: "Udawalawe National Park",
    region: "Uva Province",
    category: "Wildlife",
    description: "Amazing wildlife and safari experiences.",
    image: udawalaweImage,
    popularity: 90,
  },
  {
    id: "sinharaja",
    name: "Sinharaja Forest Reserve",
    region: "Sabaragamuwa Province",
    category: "Nature",
    description: "Rainforest, biodiversity and nature trails.",
    image: sinharajaImage,
    popularity: 88,
  },
  {
    id: "arugam-bay",
    name: "Arugam Bay",
    region: "Eastern Province",
    category: "Adventure",
    description: "Surfing, beaches and laid-back vibes.",
    image: arugamBayImage,
    popularity: 86,
  },
  {
    id: "nine-arch-bridge",
    name: "Nine Arch Bridge",
    region: "Uva Province",
    category: "Heritage",
    description: "Iconic views and stunning landscapes.",
    image: nineArchImage,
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
  description:
    "Explore places you love and organize your next journey.",
  buttonText: "Plan Your Trip",
};
