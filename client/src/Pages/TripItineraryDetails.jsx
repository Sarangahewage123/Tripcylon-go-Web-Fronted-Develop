
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Users,
  MapPin,
  Plane,
  Heart,
  Share2,
  CheckCircle2,
  Route,
  Mountain,
  Info,
  Image as ImageIcon,
  Clock,
  Hotel,
  Camera,
  Download,
  Pencil,
  Trash2,
  Headset,
  ChevronRight,
} from "lucide-react";

import Sidebar from "../Components/layout/Sidebar";
import Topbar from "../Components/layout/Topbar";

import { myTripsData } from "../data/MyTrips";

const tabs = [
  { id: "itinerary", label: "Itinerary", icon: Route },
  { id: "destinations", label: "Destinations", icon: Mountain },
  { id: "travel", label: "Travel Info", icon: Info },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
];

function TripItineraryDetails() {
  const { tripId } = useParams();
  const navigate = useNavigate();

  const trip = myTripsData.find(
    (item) => String(item.id) === String(tripId)
  );

  const [activeTab, setActiveTab] = useState("itinerary");
  const [isFavorite, setIsFavorite] = useState(false);

  if (!trip) {
    return (
      <div className="min-h-screen bg-[#FCFAF5]">
        <Sidebar />

        <div className="min-h-screen lg:ml-[214px]">
          <Topbar />

          <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
            <MapPin size={45} className="text-emerald-800" />

            <h1 className="mt-4 text-2xl font-bold text-slate-800">
              Trip not found
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              We couldn't find the trip you're looking for.
            </p>

            <button
              onClick={() => navigate("/my-trips")}
              className="mt-6 rounded-xl bg-[#06442F] px-6 py-3 text-sm font-semibold text-white"
            >
              Back to My Trips
            </button>
          </div>
        </div>
      </div>
    );
  }

  const gallery = trip.gallery?.length
    ? trip.gallery
    : [trip.image].filter(Boolean);

  const destinations = trip.destinations?.length
    ? trip.destinations
    : [trip.location];

  const itinerary = trip.itinerary || [];

  const handleShare = async () => {
    const shareText = `Check out my ${trip.title} trip to ${trip.location}!`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: trip.title,
          text: shareText,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        window.alert("Trip details copied to clipboard!");
      } else {
        window.alert(shareText);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        window.alert("Unable to share this trip.");
      }
    }
  };

  const handleDownload = () => {
    const itineraryText = [
      trip.title,
      "Trip Itinerary",
      "-------------------------",
      `Location: ${trip.location}`,
      `Date: ${trip.date}`,
      `Duration: ${trip.duration}`,
      `Travelers: ${trip.travelers}`,
      "",
      "Destinations:",
      ...destinations.map((destination) => `- ${destination}`),
      "",
      "Daily Itinerary:",
      ...itinerary.map(
        (day) =>
          `${day.day}: ${day.title}\n${day.date || ""}\n${day.description || ""}`
      ),
    ].join("\n");

    const file = new Blob([itineraryText], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${trip.title.replace(/\s+/g, "-")}-itinerary.txt`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleCancelTrip = () => {
    if (!window.confirm("Are you sure you want to cancel this trip?")) return;

    window.alert(
      "This is a frontend demo. Connect this action to your trip data to save the cancellation."
    );
  };

  const handleEditTrip = () => {
    navigate(`/trip-planner?edit=${trip.id}`);
  };

  return (
    <div className="min-h-screen bg-[#FCFAF5]">
      <Sidebar />

      <div className="min-h-screen lg:ml-[214px]">
        <Topbar />

        <main className="space-y-5 p-3 sm:p-5 lg:p-6">
          {/* Trip Hero */}
          <section
            className="relative min-h-[270px] overflow-hidden rounded-[22px] bg-cover bg-center sm:min-h-[300px]"
            style={{
              backgroundImage: `url("${trip.image}")`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/65 to-black/10" />

            <div className="relative flex min-h-[270px] flex-col justify-between p-5 sm:min-h-[300px] sm:p-8">
              <div>
                <button
                  onClick={() => navigate("/my-trips")}
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 text-sm font-semibold text-[#123D31] shadow-md transition hover:bg-white"
                >
                  <ArrowLeft size={17} />
                  Back to My Trips
                </button>

                <div className="mt-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-xs font-bold text-white sm:text-sm">
                    <CheckCircle2 size={16} />
                    {trip.status} Trip
                  </span>

                  <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-[#10352F] sm:text-4xl lg:text-5xl">
                    {trip.title}
                  </h1>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-[#173B43] sm:text-base">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={19} />
                      {trip.date}
                    </span>

                    <span className="hidden text-gray-500 sm:inline">|</span>

                    <span className="flex items-center gap-2">
                      <Users size={19} />
                      {trip.travelers} Travelers
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123D31] shadow-md transition hover:bg-gray-50"
                >
                  <Share2 size={18} />
                  Share Trip
                </button>

                <button
                  onClick={() => setIsFavorite((current) => !current)}
                  aria-label="Toggle favorite"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#123D31] shadow-md transition hover:scale-105"
                >
                  <Heart
                    size={23}
                    fill={isFavorite ? "currentColor" : "none"}
                    className={isFavorite ? "text-red-500" : ""}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Main Content */}
          <section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
            {/* Left Sidebar */}
            <aside className="space-y-4">
              <div className="rounded-2xl border border-[#EAE7DC] bg-white/70 p-5 shadow-sm">
                <h2 className="flex items-center gap-3 border-b border-gray-200 pb-4 text-xl font-bold text-[#17343D]">
                  <CalendarDays size={22} className="text-emerald-900" />
                  Trip Summary
                </h2>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-3 text-slate-700">
                      <Plane size={21} className="text-emerald-900" />
                      Total Days
                    </span>
                    <strong className="text-slate-900">
                      {trip.duration}
                    </strong>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4 text-sm">
                    <span className="flex items-center gap-3 text-slate-700">
                      <MapPin size={21} className="text-emerald-900" />
                      Destinations
                    </span>
                    <strong className="text-slate-900">
                      {destinations.length} Places
                    </strong>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4 text-sm">
                    <span className="flex items-center gap-3 text-slate-700">
                      <Users size={21} className="text-emerald-900" />
                      Travelers
                    </span>
                    <strong className="text-slate-900">
                      {trip.travelers} People
                    </strong>
                  </div>
                </div>
              </div>

              <div className="group relative h-52 overflow-hidden rounded-2xl">
                <img
                  src={gallery[0] || trip.image}
                  alt={trip.location}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-2 text-sm font-semibold text-white backdrop-blur-sm">
                  <MapPin size={16} />
                  {trip.location}
                </div>
              </div>

              <div className="rounded-2xl bg-[#E8EFD5] p-5">
                <div className="flex items-center gap-3">
                  <Headset size={37} className="text-emerald-900" />

                  <div>
                    <h3 className="font-bold text-[#163A31]">
                      Need Help?
                    </h3>
                    <p className="mt-1 text-xs text-[#49634E]">
                      Our support team is here for you.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate("/contact")}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-900 px-5 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-900 hover:text-white"
                >
                  Contact Support
                  <ChevronRight size={16} />
                </button>
              </div>
            </aside>

            {/* Right Content */}
            <div className="min-w-0 rounded-2xl border border-[#EAE7DC] bg-white/60 p-3 shadow-sm sm:p-5">
              {/* Tabs */}
              <div className="grid grid-cols-2 gap-2 rounded-full bg-[#F0EEE5] p-1.5 md:grid-cols-4">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs font-bold transition sm:text-sm ${
                        isActive
                          ? "bg-[#06442F] text-white shadow-md"
                          : "text-[#183B3B] hover:bg-white/70"
                      }`}
                    >
                      <Icon size={18} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Itinerary Tab */}
              {activeTab === "itinerary" && (
                <div className="mt-6">
                  {itinerary.length > 0 ? (
                    <div className="relative space-y-0">
                      <div className="absolute bottom-5 left-[11px] top-5 w-0.5 bg-emerald-900/30" />

                      {itinerary.map((day, index) => (
                        <div
                          key={day.id || index}
                          className="relative grid grid-cols-1 gap-4 border-b border-gray-100 py-5 pl-9 sm:grid-cols-[minmax(0,1fr)_220px] sm:pl-10"
                        >
                          <span className="absolute left-1 top-7 h-4 w-4 rounded-full border-4 border-emerald-900 bg-white" />

                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="rounded-full bg-emerald-700 px-4 py-1.5 text-sm font-bold text-white">
                                {day.day || `Day ${index + 1}`}
                              </span>

                              <span className="text-sm text-gray-500">
                                {day.date || ""}
                              </span>
                            </div>

                            <h3 className="mt-2 text-lg font-bold text-[#172F3D]">
                              {day.title}
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-gray-600">
                              {day.description}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">
                              {day.travelTime && (
                                <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2 text-xs font-medium text-slate-700">
                                  <Clock size={15} />
                                  {day.travelTime}
                                </span>
                              )}

                              {day.activity && (
                                <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2 text-xs font-medium text-slate-700">
                                  <Camera size={15} />
                                  {day.activity}
                                </span>
                              )}

                              {day.accommodation && (
                                <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2 text-xs font-medium text-slate-700">
                                  <Hotel size={15} />
                                  {day.accommodation}
                                </span>
                              )}
                            </div>
                          </div>

                          {day.image && (
                            <img
                              src={day.image}
                              alt={day.title}
                              className="h-36 w-full rounded-xl object-cover sm:h-32"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-14 text-center">
                      <Route
                        size={38}
                        className="mx-auto text-emerald-800"
                      />

                      <h3 className="mt-4 font-bold text-slate-800">
                        Your itinerary details
                      </h3>

                      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                        Detailed daily routes and activities have not been
                        added to this sample trip yet.
                      </p>

                      <div className="mx-auto mt-5 max-w-sm rounded-xl bg-[#F3F3EB] p-4 text-left">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                          Trip destination
                        </p>
                        <p className="mt-2 flex items-center gap-2 font-bold text-slate-800">
                          <MapPin size={17} className="text-emerald-800" />
                          {trip.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Destinations Tab */}
              {activeTab === "destinations" && (
                <div className="mt-6">
                  <h2 className="text-xl font-bold text-slate-800">
                    Places in this trip
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Explore the destinations included in your travel plan.
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {destinations.map((destination, index) => (
                      <div
                        key={`${destination}-${index}`}
                        className="overflow-hidden rounded-xl border border-gray-100 bg-white"
                      >
                        <img
                          src={gallery[index % gallery.length] || trip.image}
                          alt={destination}
                          className="h-40 w-full object-cover"
                        />

                        <div className="p-4">
                          <h3 className="font-bold text-slate-800">
                            {destination}
                          </h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Travel Info Tab */}
              {activeTab === "travel" && (
                <div className="mt-6">
                  <h2 className="text-xl font-bold text-slate-800">
                    Travel Information
                  </h2>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {[
                      {
                        label: "Destination",
                        value: trip.location,
                        icon: MapPin,
                      },
                      {
                        label: "Travel Dates",
                        value: trip.date,
                        icon: CalendarDays,
                      },
                      {
                        label: "Duration",
                        value: trip.duration,
                        icon: Clock,
                      },
                      {
                        label: "Travelers",
                        value: `${trip.travelers} People`,
                        icon: Users,
                      },
                      {
                        label: "Trip Status",
                        value: trip.status,
                        icon: CheckCircle2,
                      },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className="rounded-xl border border-gray-100 bg-white p-4"
                        >
                          <div className="flex items-center gap-3">
                            <Icon
                              size={21}
                              className="text-emerald-800"
                            />

                            <div>
                              <p className="text-xs text-gray-400">
                                {item.label}
                              </p>

                              <p className="mt-1 text-sm font-semibold text-slate-800">
                                {item.value}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Gallery Tab */}
              {activeTab === "gallery" && (
                <div className="mt-6">
                  <h2 className="text-xl font-bold text-slate-800">
                    Trip Gallery
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Beautiful moments from your destination.
                  </p>

                  {gallery.length > 0 ? (
                    <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                      {gallery.map((image, index) => (
                        <img
                          key={`${image}-${index}`}
                          src={image}
                          alt={`${trip.title} gallery ${index + 1}`}
                          className="h-36 w-full rounded-xl object-cover transition hover:scale-[1.02] sm:h-48"
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="py-12 text-center text-sm text-gray-500">
                      No gallery images available.
                    </p>
                  )}
                </div>
              )}

              {/* Bottom Actions */}
              <div className="mt-6 grid gap-3 border-t border-gray-200 pt-5 sm:grid-cols-3">
                <button
                  onClick={handleEditTrip}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#06442F] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#0b6342]"
                >
                  <Pencil size={18} />
                  Edit Trip
                </button>

                <button
                  onClick={handleCancelTrip}
                  disabled={trip.status === "Cancelled"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-700 px-4 py-3.5 text-sm font-bold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Trash2 size={18} />
                  Cancel Trip
                </button>

                <button
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-900 px-4 py-3.5 text-sm font-bold text-emerald-950 transition hover:bg-emerald-50"
                >
                  <Download size={18} />
                  Download Itinerary
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default TripItineraryDetails;
