
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Shared layout
import MainLayout from "../Components/layout/MainLayout";

// Trip Planner components
import TripPlannerHero from "../Components/TripPlannerPage/TripPlannerHero";
import TripDetailsForm from "../Components/TripPlannerPage/TripDetailsForm";
import DestinationSelection from "../Components/TripPlannerPage/DestinationSelection";
import DestinationModal from "../Components/TripPlannerPage/DestinationModal";
import TripItinerary from "../Components/TripPlannerPage/TripItinerary";
import AddDayModal from "../Components/TripPlannerPage/AddDayModal";
import AddActivityModal from "../Components/TripPlannerPage/AddActivityModal";
import TripSummary from "../Components/TripPlannerPage/TripSummary";
import SaveTripCTA from "../Components/TripPlannerPage/SaveTripCTA";
import TripSuccessModal from "../Components/TripPlannerPage/TripSuccessModal";
import SavedTrips from "../Components/TripPlannerPage/SavedTrips";

// Data
import {
  destinations,
  initialTripForm,
} from "../data/TripPlanner";

const STORAGE_KEY = "tripcylon-saved-trips";

// Create a new itinerary day
const createDay = (date = "") => ({
  id: `day-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  date,
  items: [],
});

// Safely load saved trips
const loadSavedTrips = () => {
  try {
    const storedTrips = localStorage.getItem(STORAGE_KEY);

    if (!storedTrips) return [];

    const parsedTrips = JSON.parse(storedTrips);

    return Array.isArray(parsedTrips) ? parsedTrips : [];
  } catch (error) {
    console.error("Unable to load saved trips:", error);
    return [];
  }
};

function TripPlanner() {
  const navigate = useNavigate();

  // Trip details
  const [form, setForm] = useState(initialTripForm);
  const [preferences, setPreferences] = useState([]);

  // Destination selection
  const [selectedIds, setSelectedIds] = useState([]);

  // Itinerary
  const [days, setDays] = useState(() => [createDay()]);
  const [activeDay, setActiveDay] = useState(0);

  // Modal visibility
  const [showDestinationModal, setShowDestinationModal] = useState(false);
  const [showAddDayModal, setShowAddDayModal] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Summary and saved trips
  const [showSummary, setShowSummary] = useState(false);
  const [savedTrips, setSavedTrips] = useState(loadSavedTrips);
  const [editingTripId, setEditingTripId] = useState(null);

  // Save trips to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedTrips)
      );
    } catch (error) {
      console.error("Unable to save trips:", error);
    }
  }, [savedTrips]);

  // Scroll to a page section
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Toggle destination selection
  const handleToggleDestination = (destinationId) => {
    setSelectedIds((previous) =>
      previous.includes(destinationId)
        ? previous.filter((id) => id !== destinationId)
        : [...previous, destinationId]
    );
  };

  // Add an experience to the active itinerary day
  const handleAddExperienceToDay = (experience) => {
    if (!experience) return;

    setDays((previous) =>
      previous.map((day, index) => {
        if (index !== activeDay) return day;

        const alreadyExists = day.items.some(
          (item) => item.experienceId === experience.id
        );

        if (alreadyExists) return day;

        const newItem = {
          id: `experience-${Date.now()}-${experience.id}`,
          type: "experience",
          experienceId: experience.id,

          // Preserve original experience information
          experience: {
            ...experience,
          },

          name: experience.title,
          image: experience.image,
          region: experience.region,
          location: experience.location,
        };

        return {
          ...day,
          items: [...day.items, newItem],
        };
      })
    );
  };

  // Add selected destinations to active day
  const handleAddSelectedDestinations = () => {
    const selectedDestinations = destinations.filter(
      (destination) => selectedIds.includes(destination.id)
    );

    setDays((previous) =>
      previous.map((day, index) => {
        if (index !== activeDay) return day;

        const existingIds = day.items.map(
          (item) => item.destinationId
        );

        const newItems = selectedDestinations
          .filter(
            (destination) => !existingIds.includes(destination.id)
          )
          .map((destination) => ({
            id: `destination-${Date.now()}-${destination.id}`,
            type: "destination",
            destinationId: destination.id,
            name: destination.name,
            image: destination.image,
            region: destination.region,
          }));

        return {
          ...day,
          items: [...day.items, ...newItems],
        };
      })
    );

    setShowDestinationModal(false);
  };

  // Remove an itinerary item
  const handleRemoveActivity = (dayIndex, itemIndex) => {
    setDays((previous) =>
      previous.map((day, index) =>
        index === dayIndex
          ? {
              ...day,
              items: day.items.filter(
                (_, itemIndexToRemove) =>
                  itemIndexToRemove !== itemIndex
              ),
            }
          : day
      )
    );
  };

  // Add a new itinerary day
  const handleAddDay = (date) => {
    const newDay = createDay(date);

    setDays((previous) => [...previous, newDay]);
    setActiveDay(days.length);
    setShowAddDayModal(false);
  };

  // Reset current trip plan
  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset your current trip plan?"
    );

    if (!confirmed) return;

    setForm(initialTripForm);
    setPreferences([]);
    setSelectedIds([]);
    setDays([createDay()]);
    setActiveDay(0);
    setShowSummary(false);
    setEditingTripId(null);
  };

  // Validate and show trip summary
  const handleShowSummary = () => {
    if (!form.name?.trim()) {
      window.alert("Please enter a trip name.");
      scrollToSection("trip-details");
      return;
    }

    if (!form.start) {
      window.alert("Please select your starting location.");
      scrollToSection("trip-details");
      return;
    }

    if (!form.startDate) {
      window.alert("Please select your travel date.");
      scrollToSection("trip-details");
      return;
    }

    const hasActivities = days.some(
      (day) => day.items && day.items.length > 0
    );

    if (!hasActivities) {
      window.alert(
        "Please add at least one destination or experience to your itinerary."
      );

      scrollToSection("trip-itinerary");
      return;
    }

    setShowSummary(true);

    window.setTimeout(() => {
      scrollToSection("trip-summary");
    }, 100);
  };

  // Save a new trip or update existing trip
  const handleSaveTrip = () => {
    // Save destination names together with their images
    const tripDestinations = [
      ...new Map(
        days
          .flatMap((day) => day.items || [])
          .filter((item) => item.name)
          .map((item) => {
            const destinationId =
              item.destinationId || item.experienceId || item.id;

            return [
              destinationId,
              {
                id: destinationId,
                name: item.name,
                image:
                  item.image ||
                  item.experience?.image ||
                  "",
                region:
                  item.region ||
                  item.experience?.region ||
                  "",
                location:
                  item.location ||
                  item.experience?.location ||
                  "",
                type: item.type || "destination",
              },
            ];
          })
      ).values(),
    ];

    const tripToSave = {
      id: editingTripId || `trip-${Date.now()}`,
      name: form.name.trim(),
      start: form.start,
      startDate: form.startDate,
      endDate: form.endDate,
      travelers: form.travelers,
      budget: form.budget,
      preferences,
      selectedIds,
      days,
      destinations: tripDestinations,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setSavedTrips((previous) => {
      if (editingTripId) {
        return previous.map((trip) =>
          trip.id === editingTripId ? tripToSave : trip
        );
      }

      return [tripToSave, ...previous];
    });

    setEditingTripId(null);
    setShowSummary(false);
    setShowSuccessModal(true);
  };

  // Edit a saved trip
  const handleEditTrip = (trip) => {
    setForm({
      ...initialTripForm,
      ...trip,
    });

    setPreferences(trip.preferences || []);
    setSelectedIds(trip.selectedIds || []);

    const restoredDays =
      Array.isArray(trip.days) && trip.days.length > 0
        ? trip.days.map((day) => ({
            ...day,
            items: Array.isArray(day.items) ? day.items : [],
          }))
        : [createDay(trip.startDate || "")];

    setDays(restoredDays);
    setActiveDay(0);
    setEditingTripId(trip.id);
    setShowSummary(false);

    scrollToSection("trip-details");
  };

  // Delete a saved trip
  const handleDeleteTrip = (tripId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this saved trip?"
    );

    if (!confirmed) return;

    setSavedTrips((previous) =>
      previous.filter((trip) => trip.id !== tripId)
    );
  };

  // View saved trips
  const handleViewSavedTrips = () => {
    setShowSuccessModal(false);

    window.setTimeout(() => {
      scrollToSection("saved-trips");
    }, 100);
  };

  // Navigate home
  const handleBackHome = () => {
    setShowSuccessModal(false);
    navigate("/");
  };

  return (
    <MainLayout>
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <TripPlannerHero
          onStart={() => scrollToSection("trip-details")}
        />

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Trip Details */}
          <section id="trip-details" className="scroll-mt-24">
            <TripDetailsForm
              form={form}
              setForm={setForm}
              preferences={preferences}
              setPreferences={setPreferences}
              onFindTrip={() =>
                scrollToSection("destination-selection")
              }
            />
          </section>

          {/* Destination Selection */}
          <section
            id="destination-selection"
            className="scroll-mt-24 py-10"
          >
            <DestinationSelection
              selectedIds={selectedIds}
              onToggle={handleToggleDestination}
              onViewAll={() => setShowDestinationModal(true)}
            />
          </section>

          {/* Itinerary Builder */}
          <section
            id="trip-itinerary"
            className="scroll-mt-24"
          >
            <TripItinerary
              days={days}
              activeDay={activeDay}
              setActiveDay={setActiveDay}
              onAddDay={() => setShowAddDayModal(true)}
              onAddDestination={() =>
                setShowDestinationModal(true)
              }
              onAddActivity={() => setShowActivityModal(true)}
              onRemoveActivity={handleRemoveActivity}
              onReset={handleReset}
            />
          </section>

          {/* Save Trip CTA */}
          {!showSummary && (
            <section className="py-10">
              <SaveTripCTA onClick={handleShowSummary} />
            </section>
          )}

          {/* Trip Summary */}
          {showSummary && (
            <section
              id="trip-summary"
              className="scroll-mt-24 py-10"
            >
              <TripSummary
                form={form}
                preferences={preferences}
                days={days}
                onSave={handleSaveTrip}
                onBack={() => setShowSummary(false)}
              />
            </section>
          )}

          {/* Saved Trips */}
          <section
            id="saved-trips"
            className="scroll-mt-24 py-8"
          >
            <SavedTrips
              trips={savedTrips}
              onEdit={handleEditTrip}
              onDelete={handleDeleteTrip}
            />
          </section>
        </div>
      </main>

      {/* Destination Modal */}
      <DestinationModal
        open={showDestinationModal}
        onClose={() => setShowDestinationModal(false)}
        selectedIds={selectedIds}
        onToggle={handleToggleDestination}
        onDone={handleAddSelectedDestinations}
      />

      {/* Add Experience Modal */}
      <AddActivityModal
        open={showActivityModal}
        onClose={() => setShowActivityModal(false)}
        onAdd={handleAddExperienceToDay}
        existingItems={days[activeDay]?.items || []}
      />

      {/* Add Day Modal */}
      <AddDayModal
        open={showAddDayModal}
        onClose={() => setShowAddDayModal(false)}
        onAdd={handleAddDay}
        defaultDate={form.startDate}
      />

      {/* Success Modal */}
      <TripSuccessModal
        open={showSuccessModal}
        onClose={handleViewSavedTrips}
        onViewTrips={handleViewSavedTrips}
        onBackHome={handleBackHome}
      />
    </MainLayout>
  );
}

export default TripPlanner;
