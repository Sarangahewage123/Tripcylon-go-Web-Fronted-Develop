
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Heart,
  Compass,
  Map,
  Luggage,
} from "lucide-react";

// Dashboard user
export const dashboardUser = {
  name: "Saranga Hewage",
  avatar:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
  notificationCount: 3,
};

// Sidebar navigation
export const sidebarLinks = [
  { label: "Dashboard", path: "/dashboard", icon: "Home" },
  { label: "My Trips", path: "/my-trips", icon: "CalendarDays" },
  { label: "Favorites", path: "/favorites", icon: "Heart" },
  { label: "Notifications", path: "/notifications", icon: "Bell", badge: 3 },
  { label: "My Profile", path: "/profile", icon: "UserRound" },
  { label: "Settings", path: "/settings", icon: "Settings" },
];

// Hero banner
export const dashboardHero = {
  title: "Welcome Back,",
  highlight: "Explorer!",
  description:
    "Continue your journey and discover the beauty of Sri Lanka.",
  buttonText: "Explore Destinations",
  buttonLink: "/destinations",
  image: "/images/anuradhapura-guide.jpeg",
};

// Dashboard statistics
export const dashboardStats = [
  {
    title: "Total Trips",
    value: "3",
    icon: BriefcaseBusiness,
    theme: "green",
  },
  {
    title: "Upcoming Trips",
    value: "1",
    icon: CalendarDays,
    theme: "blue",
  },
  {
    title: "Places Visited",
    value: "12",
    icon: MapPin,
    theme: "yellow",
  },
  {
    title: "Saved Destinations",
    value: "8",
    icon: Heart,
    theme: "green",
  },
];

// Upcoming trips
export const upcomingTrips = [
  {
    id: 1,
    title: "Galle Adventure Trip",
    date: "Dec 15 – Dec 17, 2026",
    location: "Galle",
    image: "/images/gallefort2.jpeg",
    status: "Upcoming",
    detailsLink: "/my-trips",
    manageLink: "/my-trips",
  },
];

// Recent activities
export const recentActivities = [
  {
    id: 1,
    title: "You viewed Sigiriya",
    time: "2 hours ago",
    image: "/images/sigiriya-1.jpg",
    icon: "Eye",
  },
  {
    id: 2,
    title: "You saved Ella Train Journey",
    time: "1 day ago",
    image: "/images/ella2.jpg",
    icon: "Heart",
  },
  {
    id: 3,
    title: "You planned a trip to Anuradhapura",
    time: "2 days ago",
    image: "/images/anuradhapura-guide.jpeg",
    icon: "CalendarDays",
  },
];

// Favorite destinations
export const favoriteDestinations = [
  {
    id: 1,
    name: "Sigiriya Rock",
    location: "Sigiriya",
    image: "/images/sigiriya-1.jpg",
    link: "/destinations",
  },
  {
    id: 2,
    name: "Ella",
    location: "Ella",
    image: "/images/ella2.jpg",
    link: "/destinations",
  },
  {
    id: 3,
    name: "Galle Fort",
    location: "Galle",
    image: "/images/gallefort2.jpeg",
    link: "/destinations",
  },
];

// Quick actions
export const quickActions = [
  {
    title: "Plan a New Trip",
    icon: Compass,
    link: "/trip-planner",
    theme: "dark",
  },
  {
    title: "Explore Destinations",
    icon: Map,
    link: "/destinations",
    theme: "light",
  },
  {
    title: "View My Trips",
    icon: Luggage,
    link: "/my-trips",
    theme: "wide",
  },
];

// Travel recommendation
export const travelRecommendation = {
  category: "Travel Recommendation",
  title: "Nuwara Eliya",
  description:
    "Experience the cool breeze and scenic beauty of Sri Lanka's hill country.",
  image: "/images/nuwaraeliya-guide.webp",
  link: "/destinations",
  buttonText: "Explore Now",
};
