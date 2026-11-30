
import {
  X,
  MapPin,
  CalendarDays,
  Users,
} from "lucide-react";

function TripDetailsModal({ trip, onClose }) {
  if (!trip) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="relative h-52">
          <img
            src={trip.image}
            alt={trip.title}
            className="h-full w-full object-cover"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-3 top-3 rounded-full bg-white p-2 text-gray-800 shadow"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <span className="rounded-full bg-[#08794D] px-3 py-1 text-xs font-bold text-white">
            {trip.status}
          </span>

          <h2 className="mt-3 text-2xl font-extrabold text-[#06442F]">
            {trip.title}
          </h2>

          <div className="mt-4 space-y-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <MapPin size={17} />
              {trip.location}
            </p>

            <p className="flex items-center gap-2">
              <CalendarDays size={17} />
              {trip.date} · {trip.duration}
            </p>

            <p className="flex items-center gap-2">
              <Users size={17} />
              {trip.travelers} {trip.travelers === 1 ? "Traveler" : "Travelers"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-full bg-[#06442F] px-5 py-3 font-bold text-white hover:bg-[#0b6342]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default TripDetailsModal;
