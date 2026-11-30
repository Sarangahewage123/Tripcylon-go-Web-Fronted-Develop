
export const myTripsData = [
  {
    id: 1,
    title: "Sigiriya Adventure",
    location: "Sigiriya, Sri Lanka",
    date: "Dec 15 – Dec 17, 2026",
    duration: "3 Days",
    travelers: 2,
    status: "Upcoming",
    image: "/images/sigiriya-1.jpg",
    gallery: [
      "/images/sigiriya-1.jpg",
      "/images/anuradapura.jpg",
      "/images/gallefort2.jpeg",
    ],
  },
  {
    id: 2,
    title: "Galle Getaway",
    location: "Galle, Sri Lanka",
    date: "Nov 10 – Nov 12, 2026",
    duration: "3 Days",
    travelers: 2,
    status: "Completed",
    image: "/images/gallefort2.jpeg",
    gallery: [
      "/images/gallefort2.jpeg",
      "/images/ella2.jpg",
      "/images/sigiriya-1.jpg",
    ],
  },
  {
    id: 3,
    title: "Ella Highlands",
    location: "Ella, Sri Lanka",
    date: "Oct 05 – Oct 08, 2026",
    duration: "3 Days",
    travelers: 1,
    status: "Cancelled",
    image: "/images/ella2.jpg",
    gallery: [
      "/images/ella2.jpg",
      "/images/sigiriya-1.jpg",
      "/images/gallefort2.jpeg",
    ],
  },
];

export const tripFilters = [
  { label: "All Trips", value: "All" },
  { label: "Upcoming", value: "Upcoming" },
  { label: "Completed", value: "Completed" },
  { label: "Cancelled", value: "Cancelled" },
];
