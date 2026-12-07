
import { Routes, Route, Link } from "react-router-dom";

// Pages
import HomePage from "../Pages/HomePage";
import Destinations from "../Pages/Destinations";
import DestinationsDetailes from "../Pages/DestinationsDetailes";
import Experiences from "../Pages/Experiences";
import ExperienceDetailes from "../Pages/ExperienceDetailes";
import TripPlanner from "../Pages/TripPlanner";
import TravelGuides from "../Pages/TravelGuides";
import TravelGuideDetails from "../Pages/TravelGuideDetails";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import ForgotPassword from "../Pages/ForgotPassword";
import OtpVerification from "../Pages/OtpVerification";
import ResetPassword from "../Pages/ResetPassword";
import Dashboard from "../Pages/Dashboard";
import MyTrips from "../Pages/MyTrips";
import Favorites from "../Pages/Favorites";
import Profile from "../Pages/Profile";
import Notifications from "../Pages/Notifications";
import Settings from "../Pages/Settings";
import TripItineraryDetails from "../Pages/TripItineraryDetails";

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="font-serif text-4xl font-bold text-emerald-950">
        Page Not Found
      </h1>

      <p className="mt-3 text-gray-600">
        The page you are looking for doesn't exist yet.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<HomePage />} />

      {/* Destinations */}
      <Route path="/destinations" element={<Destinations />} />

      <Route
        path="/destinations/:destinationId"
        element={<DestinationsDetailes />}
      />

      {/* Experiences */}
      <Route path="/experiences" element={<Experiences />} />

      <Route
        path="/experiences/:experienceId"
        element={<ExperienceDetailes />}
      />

      {/* Trip Planner */}
      <Route path="/trip-planner" element={<TripPlanner />} />

      <Route path="/travel-guides" element={<TravelGuides />} />

      <Route
        path="/travel-guides/:slug"
        element={<TravelGuideDetails />}
      />

      {/* About */}
      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />
      
      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Signup />} />

      <Route path="/forgot-password"element={<ForgotPassword />}/>

      <Route path="/verify-otp" element={<OtpVerification />}/>

      <Route path="/reset-password" element={<ResetPassword />}/>

  <Route path="/dashboard" element={<Dashboard />} />

  <Route path="/my-trips" element={<MyTrips />} />

  <Route path="/favorites" element={<Favorites />} />

  <Route path="/profile" element={<Profile />} />

  <Route path="/notifications" element={<Notifications />}/>

  <Route path="/settings" element={<Settings />} />

  <Route path="/my-trips/:tripId" element={<TripItineraryDetails />} />

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
