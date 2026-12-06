
export const initialNotifications = [
  {
    id: 1,
    type: "trip",
    category: "trip",
    title: "Your trip to Sigiriya is confirmed!",
    description:
      "Your booking for Sigiriya Adventure Trip has been confirmed.",
    time: "2 hours ago",
    icon: "plane",
    actionLabel: "View Trip",
    actionLink: "/my-trips",
    unread: true,
  },
  {
    id: 2,
    type: "offer",
    category: "offers",
    title: "Special Offer: 20% Off on Your Next Trip!",
    description:
      "Plan your next adventure in Ella and get 20% off.",
    time: "1 day ago",
    icon: "tag",
    actionLabel: "Explore Offer",
    actionLink: "/experiences",
    unread: true,
  },
  {
    id: 3,
    type: "welcome",
    category: "account",
    title: "Welcome to TripCylon Go!",
    description:
      "Thanks for joining us. Start exploring amazing destinations in Sri Lanka.",
    time: "3 days ago",
    icon: "bell",
    actionLabel: "Explore Now",
    actionLink: "/destinations",
    unread: false,
  },
  {
    id: 4,
    type: "trip",
    category: "trip",
    title: "Your trip to Galle has been updated",
    description:
      "The travel dates for your Galle trip are now 10 – 12 Dec, 2026.",
    time: "5 days ago",
    icon: "calendar",
    actionLabel: "View Details",
    actionLink: "/my-trips",
    unread: true,
  },
  {
    id: 5,
    type: "destination",
    category: "account",
    title: "New Destination: Nuwara Eliya",
    description:
      "Discover the cool breeze and scenic beauty of Nuwara Eliya.",
    time: "1 week ago",
    icon: "star",
    actionLabel: "Explore Destination",
    actionLink: "/destinations",
    unread: false,
  },
];

export const notificationCategories = [
  { id: "all", label: "All" },
  { id: "trip", label: "Trip Updates" },
  { id: "offers", label: "Offers & Deals" },
  { id: "account", label: "Account Alerts" },
  { id: "messages", label: "Messages" },
];

export const notificationSummary = {
  total: 12,
};

export const notificationPromo = {
  image: "/images/gallefort2.jpeg",
};
