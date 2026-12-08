
import {
  Compass,
  Camera,
  Heart,
  MapPin,
  Star,
  Users,
  UserPlus,
} from "lucide-react";

import loginHeroImage from "../assets/LoginPage/login-hero.jpeg";
import loginLogo from "../assets/LoginPage/logo.png";
import signupHeroImage from "../assets/LoginPage/signup-hero.jpeg";

// Login Hero Content
export const loginHero = {
  logo: loginLogo,
  tagline: "Explore Sri Lanka",
  welcome: "Welcome Back,",
  highlight: "Explorer!",
  description:
    "Continue your journey and discover the beauty of Sri Lanka.",
  image: loginHeroImage,

  features: [
    {
      icon: Compass,
      title: "Explore",
      subtitle: "Destinations",
    },
    {
      icon: Camera,
      title: "Plan Your",
      subtitle: "Trips",
    },
    {
      icon: Heart,
      title: "Save Your",
      subtitle: "Favorites",
    },
  ],
};

// Login Form Content
export const loginContent = {
  title: "Login to TripCylon Go",
  description: "Access your account and continue exploring",
  emailPlaceholder: "Email Address",
  passwordPlaceholder: "Password",
  rememberMe: "Remember Me",
  forgotPassword: "Forgot Password?",
  loginButton: "Login",
  continueWith: "or continue with",
  googleButton: "Continue with Google",
  noAccount: "Don’t have an account?",
  createAccount: "Create Account",
};

// Sign Up Hero Content
export const signupHero = {
  image: signupHeroImage,

  welcome: "Join the",
  highlight: "TripCylon Go Community!",
  description:
    "Be part of our travel community and start your journey in Sri Lanka.",

  features: [
    {
      icon: Compass,
      title: "Explore",
      subtitle: "Destinations",
    },
    {
      icon: MapPin,
      title: "Plan Your",
      subtitle: "Trips",
    },
    {
      icon: Star,
      title: "Save Your",
      subtitle: "Favorites",
    },
    {
      icon: Users,
      title: "Get Travel",
      subtitle: "Updates",
    },
  ],
};

// Sign Up Form Content
export const signupContent = {
  icon: UserPlus,
  title: "Create Your Account",
  description: "Start exploring Sri Lanka with TripCylon Go",

  fullNamePlaceholder: "Full Name",
  emailPlaceholder: "Email Address",
  passwordPlaceholder: "Password",
  confirmPasswordPlaceholder: "Confirm Password",

  termsText: "I agree to the",
  termsLink: "Terms & Conditions",
  privacyText: "and",
  privacyLink: "Privacy Policy",

  signupButton: "Create Account",
  continueWith: "or continue with",
  googleButton: "Continue with Google",

  haveAccount: "Already have an account?",
  loginText: "Login here",
};
