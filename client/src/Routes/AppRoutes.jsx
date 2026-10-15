
import { Routes, Route } from "react-router-dom";

import HomePage from "../Pages/HomePage";
import Destinations from "../Pages/Destinations";
import DestinationsDetailes from "../Pages/DestinationsDetailes";

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="font-serif text-4xl font-bold text-emerald-950">
        Page Not Found
      </h1>

      <p className="mt-3 text-gray-600">
        The page you are looking for doesn't exist yet.
      </p>

      <a
        href="/"
        className="mt-6 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
      >
        Return Home
      </a>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<HomePage />} />

      {/* Destinations Listing Page */}
      <Route path="/destinations" element={<Destinations />} />

      {/* Dynamic Destination Details Page */}
      <Route
        path="/destinations/:destinationId"
        element={<DestinationsDetailes />}
      />

      {/* 404 Page */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
