
import {
  Compass,
  Camera,
  Heart,
} from "lucide-react";

import loginHeroImage from "../assets/LoginPage/login-hero.jpeg";
import loginLogo from "../assets/LoginPage/logo.png";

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
