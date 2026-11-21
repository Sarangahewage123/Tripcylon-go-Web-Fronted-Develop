import {
  Mail,
  Phone,
  MapPin,
  Headphones,
  Map,
  Star,
  Heart,
  Globe,
  Camera,
  Video,
  Users,
} from "lucide-react";

// Contact Page Images
import contactHeroImage from "../assets/ContactPage/contact-hero.jpeg";
import travelHelpImage from "../assets/ContactPage/help.jpeg";
import newsletterImage from "../assets/ContactPage/news-letter.jpeg";

// Contact Hero
export const contactHero = {
  badge: "Contact Us",
  title: "Let's Plan Your",
  highlight: "Next Adventure",
  description:
    "Have questions? We're here to help! Reach out to us anytime.",
  image: contactHeroImage,
};

// Contact Information
export const contactInformation = {
  title: "Get in Touch",
  subtitle:
    "Feel free to reach out through any of the following channels.",
  cards: [
    {
      icon: Mail,
      title: "Email Us",
      details: ["hello@tripcyclon.go"],
      link: "mailto:hello@tripcyclon.go",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+94 77 123 4567"],
      link: "tel:+94771234567",
    },
    {
      icon: MapPin,
      title: "Our Office",
      details: ["No. 123, Travel Street,", "Colombo 01, Sri Lanka"],
      link: null,
    },
  ],
  socialTitle: "Follow Us",
  socialLinks: [
    { icon: Globe, link: "#", label: "Facebook" },
    { icon: Camera, link: "#", label: "Instagram" },
    { icon: Video, link: "#", label: "YouTube" },
    { icon: Users, link: "#", label: "LinkedIn" },
  ],
};

// Contact Form
export const contactFormContent = {
  title: "Send Us a Message",
  subtitle: "We'll get back to you as soon as possible.",
  namePlaceholder: "Your Name",
  emailPlaceholder: "Your Email",
  subjectPlaceholder: "Select a subject",
  messagePlaceholder: "How can we help you?",
  button: "Send Message",
  subjects: [
    "General Inquiry",
    "Travel Assistance",
    "Trip Planning Support",
    "Booking Support",
    "Other",
  ],
};

// Why Contact Us
export const whyContactUs = {
  title: "Why Contact Us?",
  subtitle: "We're always here to make your travel experience better.",
  benefits: [
    {
      icon: Headphones,
      title: "Travel Assistance",
      description: "Get expert advice",
    },
    {
      icon: Map,
      title: "Trip Planning Support",
      description: "Plan your perfect trip",
    },
    {
      icon: Star,
      title: "Booking Support",
      description: "Help with bookings",
    },
    {
      icon: Heart,
      title: "General Inquiries",
      description: "Ask us anything",
    },
  ],
};

// Travel Help Card
export const travelHelpCard = {
  title: "Get Travel Help",
  description:
    "Need quick assistance? Our support team is here for you.",
  button: "Visit Help Center",
  link: "/travel-guides",
  image: travelHelpImage,
};

// FAQ
export const contactFAQs = {
  title: "Frequently Asked Questions",
  subtitle: "Find quick answers to common questions.",
  questions: [
    {
      question: "Can I plan a trip without creating an account?",
      answer:
        "Yes! You can explore destinations, experiences and travel guides without creating an account.",
    },
    {
      question: "Is TripCylon Go free to use?",
      answer:
        "Yes. You can explore our travel information and use the available trip-planning features for free.",
    },
    {
      question: "Do you offer travel packages?",
      answer:
        "TripCylon Go helps you discover destinations and plan your journey. Contact us for more information about travel-related services.",
    },
  ],
};

// Newsletter
export const contactNewsletter = {
  title: "Stay Updated",
  description:
    "Subscribe to our newsletter for travel tips, latest destinations and special offers.",
  placeholder: "Your Email Address",
  button: "Subscribe",
  image: newsletterImage,
};

// Bottom CTA
export const contactCTA = {
  title: "Explore Sri Lanka with TripCylon Go",
  description: "Your next adventure is just a click away!",
  button: "Explore Destinations",
  link: "/destinations",
};