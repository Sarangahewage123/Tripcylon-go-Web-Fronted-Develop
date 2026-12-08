
export const myTripsData = [
  {
    id: 1,
    title: "Sigiriya Adventure",
    location: "Sigiriya, Sri Lanka",
    date: "Dec 15 – Dec 17, 2026",
    startDate: "2026-12-15",
    endDate: "2026-12-17",
    duration: "3 Days",
    travelers: 2,
    status: "Upcoming",
    image: "/images/sigiriya-1.jpg",

    gallery: [
      "/images/sigiriya-1.jpg",
      "/images/anuradapura.jpg",
      "/images/gallefort2.jpeg",
    ],

    itinerary: [
      {
        day: 1,
        date: "December 15, 2026",
        title: "Arrival in Sigiriya",
        activities: [
          {
            time: "09:00 AM",
            title: "Arrival in Sigiriya",
            location: "Sigiriya",
            description: "Arrive and check in to your accommodation.",
            image: "/images/sigiriya-1.jpg",
            type: "destination",
          },
          {
            time: "02:00 PM",
            title: "Explore Sigiriya Village",
            location: "Sigiriya Village",
            description: "Discover local culture and enjoy the beautiful surroundings.",
            image: "/images/sigiriya-1.jpg",
            type: "activity",
          },
        ],
      },
      {
        day: 2,
        date: "December 16, 2026",
        title: "Explore Sigiriya",
        activities: [
          {
            time: "07:00 AM",
            title: "Visit Sigiriya Rock Fortress",
            location: "Sigiriya Rock Fortress",
            description: "Explore the ancient fortress and enjoy panoramic views.",
            image: "/images/sigiriya-1.jpg",
            type: "destination",
          },
          {
            time: "03:00 PM",
            title: "Visit Pidurangala Rock",
            location: "Pidurangala",
            description: "Enjoy a scenic hike and beautiful views of Sigiriya.",
            image: "/images/sigiriya-1.jpg",
            type: "activity",
          },
        ],
      },
      {
        day: 3,
        date: "December 17, 2026",
        title: "Departure",
        activities: [
          {
            time: "09:00 AM",
            title: "Local Sightseeing",
            location: "Sigiriya",
            description: "Enjoy your final morning before departure.",
            image: "/images/sigiriya-1.jpg",
            type: "activity",
          },
        ],
      },
    ],
  },

  {
    id: 2,
    title: "Galle Getaway",
    location: "Galle, Sri Lanka",
    date: "Nov 10 – Nov 12, 2026",
    startDate: "2026-11-10",
    endDate: "2026-11-12",
    duration: "3 Days",
    travelers: 2,
    status: "Completed",
    image: "/images/gallefort2.jpeg",

    gallery: [
      "/images/gallefort2.jpeg",
      "/images/ella2.jpg",
      "/images/sigiriya-1.jpg",
    ],

    itinerary: [
      {
        day: 1,
        date: "November 10, 2026",
        title: "Discover Galle",
        activities: [
          {
            time: "10:00 AM",
            title: "Explore Galle Fort",
            location: "Galle Fort",
            description: "Walk through the historic streets and explore colonial architecture.",
            image: "/images/gallefort2.jpeg",
            type: "destination",
          },
          {
            time: "04:00 PM",
            title: "Galle Lighthouse",
            location: "Galle Lighthouse",
            description: "Enjoy the coastal views and sunset.",
            image: "/images/gallefort2.jpeg",
            type: "activity",
          },
        ],
      },
      {
        day: 2,
        date: "November 11, 2026",
        title: "Coastal Experience",
        activities: [
          {
            time: "09:00 AM",
            title: "Unawatuna Beach",
            location: "Unawatuna",
            description: "Relax and enjoy the beach.",
            image: "/images/gallefort2.jpeg",
            type: "destination",
          },
        ],
      },
      {
        day: 3,
        date: "November 12, 2026",
        title: "Departure",
        activities: [
          {
            time: "10:00 AM",
            title: "Departure from Galle",
            location: "Galle",
            description: "Complete your trip and prepare for departure.",
            image: "/images/gallefort2.jpeg",
            type: "activity",
          },
        ],
      },
    ],
  },

  {
    id: 3,
    title: "Ella Highlands",
    location: "Ella, Sri Lanka",
    date: "Oct 05 – Oct 08, 2026",
    startDate: "2026-10-05",
    endDate: "2026-10-08",
    duration: "4 Days",
    travelers: 1,
    status: "Cancelled",
    image: "/images/ella2.jpg",

    gallery: [
      "/images/ella2.jpg",
      "/images/sigiriya-1.jpg",
      "/images/gallefort2.jpeg",
    ],

    itinerary: [
      {
        day: 1,
        date: "October 5, 2026",
        title: "Arrival in Ella",
        activities: [
          {
            time: "10:00 AM",
            title: "Explore Ella Town",
            location: "Ella",
            description: "Explore the town and surrounding mountain scenery.",
            image: "/images/ella2.jpg",
            type: "destination",
          },
        ],
      },
      {
        day: 2,
        date: "October 6, 2026",
        title: "Mountain Adventure",
        activities: [
          {
            time: "08:00 AM",
            title: "Little Adam's Peak",
            location: "Ella",
            description: "Enjoy a scenic mountain hike.",
            image: "/images/ella2.jpg",
            type: "activity",
          },
          {
            time: "02:00 PM",
            title: "Nine Arch Bridge",
            location: "Ella",
            description: "Visit the famous railway bridge.",
            image: "/images/ella2.jpg",
            type: "destination",
          },
        ],
      },
      {
        day: 3,
        date: "October 7, 2026",
        title: "Nature and Relaxation",
        activities: [
          {
            time: "09:00 AM",
            title: "Ravana Falls",
            location: "Ella",
            description: "Visit the beautiful waterfall.",
            image: "/images/ella2.jpg",
            type: "destination",
          },
        ],
      },
      {
        day: 4,
        date: "October 8, 2026",
        title: "Departure",
        activities: [
          {
            time: "10:00 AM",
            title: "Departure from Ella",
            location: "Ella",
            description: "Finish your trip and head home.",
            image: "/images/ella2.jpg",
            type: "activity",
          },
        ],
      },
    ],
  },
];

export const tripFilters = [
  { label: "All Trips", value: "All" },
  { label: "Upcoming", value: "Upcoming" },
  { label: "Completed", value: "Completed" },
  { label: "Cancelled", value: "Cancelled" },
];
