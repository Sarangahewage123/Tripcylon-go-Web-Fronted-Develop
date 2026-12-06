
import {
  Leaf,
  Camera,
  Landmark,
  Palmtree,
  Utensils,
  Mountain,
  Waves,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Clock,
  Train,
  Compass,
  Plus,
  Check,
  Backpack,
  ShieldCheck,
  Ticket,
  Coffee,
  Sun,
  Heart,
  Star,
  RefreshCw,
  List,
  Plane,
  Footprints,
  Map,
} from "lucide-react";

import {
  destinationData,
  featuredDestinations,
} from "./Destinations";

// =====================================================
// TRIP PLANNER CONTENT
// =====================================================

export const tripPlannerContent = {
  hero: {
    badge: "Your Journey, Your Way",
    title: "Plan Your Perfect",
    highlight: "Sri Lankan Adventure",
    description:
      "Create your own travel itinerary, discover amazing destinations, and make unforgettable memories around Sri Lanka.",
    button: "Start Planning",
  },

  tripDetails: {
    title: "Let's Plan Your Trip",
    description: "Tell us a little about your upcoming adventure.",
    name: "Trip Name",
    namePlaceholder: "e.g. My Sri Lankan Adventure",
    location: "Starting Location",
    locationPlaceholder: "Select starting location",
    date: "Travel Date",
    travelers: "Travelers",
    travelersPlaceholder: "Select travelers",
    budget: "Travel Budget",
    budgetPlaceholder: "Select your budget",
    preferences: "What do you love?",
    findTrip: "Explore Destinations",
  },

  destinations: {
    title: "Explore Destinations",
    description:
      "Choose the places you would love to visit during your journey.",
    searchPlaceholder: "Search destinations...",
    viewAll: "View All Destinations",
    addButton: "Add to Trip",
    addedButton: "Added",
    selected: "Selected",
    empty: "No destinations found.",
  },

  itinerary: {
    title: "Build Your Itinerary",
    description: "Organize your destinations and activities day by day.",
    emptyTitle: "Your day is waiting for an adventure!",
    emptyDescription:
      "Start adding destinations and activities to build your itinerary.",
    addDestination: "Choose Destinations",
    addActivity: "Add Activity",
    addDay: "Add Day",
    reset: "Reset Plan",
  },

  destinationModal: {
    title: "Choose Destinations",
    description: "Select the destinations you want to include in your trip.",
    searchPlaceholder: "Search destinations...",
    cancel: "Cancel",
    addSelected: "Add Selected",
  },

  addDayModal: {
    title: "Add a New Day",
    description: "Choose a date for this itinerary day.",
    date: "Day Date",
    cancel: "Cancel",
    add: "Add Day",
  },

  addActivityModal: {
    title: "Add an Activity",
    description: "Choose a destination for this itinerary day.",
    searchPlaceholder: "Search destinations...",
    cancel: "Cancel",
    add: "Add Activity",
  },

  saveTrip: {
    badge: "Your Journey Awaits",
    title: "Ready to Save Your Adventure?",
    description:
      "Your perfect Sri Lankan journey is just one step away. Review and save your travel plan.",
    button: "Review My Trip",
  },

  summary: {
    title: "Your Trip Overview",
    description: "Review your travel plan before saving.",
    save: "Save My Trip",
    back: "Back to Planner",
  },

  success: {
    title: "Your Trip Has Been Saved!",
    description:
      "Your travel plan has been saved successfully. You can find it in your saved trips.",
    viewTrips: "View Saved Trips",
    backHome: "Back to Home",
  },

  savedTrips: {
    title: "Your Saved Trips",
    edit: "Edit Trip",
    delete: "Delete",
    emptyTitle: "No Saved Trips Yet",
    emptyDescription:
      "Create your first travel plan and it will appear here.",
  },
};

// =====================================================
// PREFERENCE OPTIONS
// =====================================================

export const preferenceOptions = [
  { id: "nature", label: "Nature", icon: Leaf },
  { id: "adventure", label: "Adventure", icon: Mountain },
  { id: "culture", label: "Culture", icon: Landmark },
  { id: "beaches", label: "Beaches", icon: Waves },
  { id: "food", label: "Food", icon: Utensils },
  { id: "wildlife", label: "Wildlife", icon: Camera },
  { id: "hiking", label: "Hiking", icon: Footprints },
  { id: "water", label: "Water Activities", icon: Palmtree },
];

// =====================================================
// STARTING LOCATIONS
// =====================================================

export const startingLocations = [
  "Colombo",
  "Gampaha",
  "Kalutara",
  "Kandy",
  "Matale",
  "Nuwara Eliya",
  "Galle",
  "Matara",
  "Hambantota",
  "Jaffna",
  "Kilinochchi",
  "Mannar",
  "Vavuniya",
  "Mullaitivu",
  "Batticaloa",
  "Ampara",
  "Trincomalee",
  "Kurunegala",
  "Puttalam",
  "Anuradhapura",
  "Polonnaruwa",
  "Badulla",
  "Monaragala",
  "Ratnapura",
  "Kegalle",
];

// =====================================================
// TRAVELER OPTIONS
// =====================================================

export const travelerOptions = [
  "1 Person",
  "2 People",
  "3 People",
  "4 People",
  "5 People",
  "6+ People",
];

// =====================================================
// BUDGET OPTIONS
// =====================================================

export const budgetOptions = [
  { value: "budget", label: "Budget Friendly" },
  { value: "moderate", label: "Moderate" },
  { value: "comfortable", label: "Comfortable" },
  { value: "luxury", label: "Luxury" },
];

// =====================================================
// DESTINATION IMAGE LOOKUP
// =====================================================

const getDestinationPageImage = (id) => {
  const destination = destinationData.find((item) => {
    if (id === "galle") {
      return item.id === "galle-fort";
    }

    return item.id === id;
  });

  if (destination) {
    return destination.image;
  }

  const featured = featuredDestinations.find(
    (item) => item.id === id
  );

  return featured?.image || "";
};

// =====================================================
// DESTINATIONS
// =====================================================

export const destinations = [
  {
    id: "sigiriya",
    name: "Sigiriya",
    region: "Central Province",
    category: "Culture",
    image: "",
    shortDescription: "Discover the ancient Lion Rock fortress.",
    description:
      "Explore the iconic Sigiriya Rock Fortress, ancient gardens, and surrounding landscapes.",
    duration: "2–3 hours",
    estimatedCost: "LKR 10,000",
    tags: ["culture", "history", "nature"],
  },
  {
    id: "ella",
    name: "Ella",
    region: "Uva Province",
    category: "Nature",
    image: "",
    shortDescription: "Enjoy breathtaking mountain views.",
    description:
      "Discover scenic viewpoints, waterfalls, tea plantations, and beautiful hiking trails.",
    duration: "1–2 days",
    estimatedCost: "LKR 15,000",
    tags: ["nature", "hiking", "adventure"],
  },
  {
    id: "kandy",
    name: "Kandy",
    region: "Central Province",
    category: "Culture",
    image: "",
    shortDescription: "Experience Sri Lankan heritage.",
    description:
      "Visit the Temple of the Tooth, Kandy Lake, and the beautiful surrounding hills.",
    duration: "1 day",
    estimatedCost: "LKR 8,000",
    tags: ["culture", "history"],
  },
  {
    id: "galle",
    name: "Galle",
    region: "Southern Province",
    category: "Culture",
    image: "",
    shortDescription: "Explore the historic coastal fort.",
    description:
      "Walk through Galle Fort, discover colonial architecture, and enjoy coastal views.",
    duration: "1 day",
    estimatedCost: "LKR 7,000",
    tags: ["culture", "history", "beaches"],
  },
  {
    id: "mirissa",
    name: "Mirissa",
    region: "Southern Province",
    category: "Beaches",
    image: "",
    shortDescription: "Relax on beautiful tropical beaches.",
    description:
      "Enjoy beach activities, coastal restaurants, and seasonal whale watching.",
    duration: "1–2 days",
    estimatedCost: "LKR 12,000",
    tags: ["beaches", "water", "food"],
  },
  {
    id: "trincomalee",
    name: "Trincomalee",
    region: "Eastern Province",
    category: "Beaches",
    image: "",
    shortDescription: "Discover peaceful eastern beaches.",
    description:
      "Explore Nilaveli Beach, Pigeon Island, and the coastal attractions of Trincomalee.",
    duration: "2 days",
    estimatedCost: "LKR 14,000",
    tags: ["beaches", "water", "nature"],
  },
  {
    id: "udawalawe",
    name: "Udawalawe",
    region: "Sabaragamuwa Province",
    category: "Wildlife",
    image: "",
    shortDescription: "Experience an unforgettable wildlife safari.",
    description:
      "Explore Udawalawe National Park and observe elephants and other wildlife.",
    duration: "1 day",
    estimatedCost: "LKR 18,000",
    tags: ["wildlife", "nature", "adventure"],
  },
  {
    id: "nuwara-eliya",
    name: "Nuwara Eliya",
    region: "Central Province",
    category: "Nature",
    image: "",
    shortDescription: "Enjoy cool weather and tea country.",
    description:
      "Visit tea plantations, waterfalls, gardens, and scenic mountain landscapes.",
    duration: "1–2 days",
    estimatedCost: "LKR 12,000",
    tags: ["nature", "hiking"],
  },
].map((destination) => ({
  ...destination,
  image: getDestinationPageImage(destination.id),
}));

// =====================================================
// DESTINATION HELPERS
// =====================================================

export const getDestinationById = (id) =>
  destinations.find((destination) => destination.id === id);

export const getDestinationByName = (name) =>
  destinations.find(
    (destination) =>
      destination.name.toLowerCase() === String(name).toLowerCase()
  );

// =====================================================
// ITINERARY CONTENT
// =====================================================

export const itineraryContent = {
  title: "Your Journey",
  description: "Plan each day of your adventure.",
};

// =====================================================
// TRIP INFORMATION CARDS
// =====================================================

export const tripInformationCards = [
  {
    title: "What's Included",
    description: "Your selected destinations and planned activities.",
    icon: Ticket,
  },
  {
    title: "What to Bring",
    description: "Comfortable clothes, essentials, and travel documents.",
    icon: Backpack,
  },
  {
    title: "Travel Safely",
    description: "Check local conditions and follow travel guidance.",
    icon: ShieldCheck,
  },
];

// =====================================================
// INITIAL TRIP FORM
// =====================================================

export const initialTripForm = {
  name: "",
  start: "",
  startDate: "",
  endDate: "",
  travelers: "2 People",
  budget: "moderate",
};

// =====================================================
// DATE FORMATTER
// =====================================================

export const formatTripDate = (date) => {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// =====================================================
// PLANNER ICONS
// =====================================================

export const plannerIcons = {
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Clock,
  Train,
  Compass,
  Plus,
  Check,
  Backpack,
  ShieldCheck,
  Ticket,
  Coffee,
  Sun,
  Heart,
  Star,
  RefreshCw,
  List,
  Plane,
  Footprints,
  Map,
};
