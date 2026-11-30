
import {
  CalendarDays,
  MapPin,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
  Share2,
} from "lucide-react";

function TripCard({
  trip,
  onView,
  onEdit,
  onCancel,
  onDelete,
  onBookAgain,
  onShare,
}) {
  const statusStyles = {
    Upcoming: "bg-[#08794D] text-white",
    Completed: "bg-[#08794D] text-white",
    Cancelled: "bg-gray-500 text-white",
  };

  return (
    <article className="grid overflow-hidden rounded-[18px] border border-[#EEECE5] bg-white p-3 shadow-sm transition hover:shadow-md lg:grid-cols-[245px_minmax(0,1fr)_205px]">
      {/* Destination image */}
      <div className="relative h-[190px] overflow-hidden rounded-xl lg:h-full lg:min-h-[175px]">
        <img
          src={trip.image}
          alt={trip.title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />

        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[trip.status]}`}
        >
          {trip.status === "Upcoming" && <Clock size={13} />}
          {trip.status === "Completed" && <CheckCircle2 size={13} />}
          {trip.status === "Cancelled" && <XCircle size={13} />}
          {trip.status}
        </span>
      </div>

      {/* Trip information */}
      <div className="flex min-w-0 flex-col justify-center px-2 py-4 lg:px-5">
        <h2 className="text-xl font-extrabold text-[#17252D]">
          {trip.title}
        </h2>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <MapPin size={16} className="shrink-0 text-[#07543B]" />
          {trip.location}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600">
          <CalendarDays size={16} className="shrink-0 text-[#07543B]" />
          <span>{trip.date}</span>
          <span>•</span>
          <span>{trip.duration}</span>
        </div>

        <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
          <Users size={17} className="text-[#07543B]" />
          {trip.travelers} {trip.travelers === 1 ? "Traveler" : "Travelers"}
        </div>

        {/* Image gallery */}
        <div className="mt-3 flex items-center gap-2">
          {trip.gallery.slice(0, 3).map((image, index) => (
            <img
              key={`${trip.id}-${index}`}
              src={image}
              alt={`${trip.title} ${index + 1}`}
              className="h-10 w-[62px] rounded-lg object-cover"
            />
          ))}

          <span className="flex h-10 w-12 items-center justify-center rounded-full bg-[#F1F0EA] text-sm font-bold text-[#06442F]">
            +1
          </span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-row flex-wrap gap-2 border-t border-[#E8E6DF] pt-3 lg:flex-col lg:justify-center lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
        <button
          type="button"
          onClick={() => onView(trip)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#06442F] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#0b6342] lg:flex-none"
        >
          <Eye size={16} />
          View Details
        </button>

        {trip.status === "Upcoming" && (
          <>
            <button
              type="button"
              onClick={() => onEdit(trip)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#07543B] px-3 py-2.5 text-sm font-semibold text-[#07543B] hover:bg-[#EAF3ED] lg:flex-none"
            >
              <Pencil size={16} />
              Edit Trip
            </button>

            <button
              type="button"
              onClick={() => onCancel(trip.id)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-400 px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 lg:flex-none"
            >
              <Trash2 size={16} />
              Cancel Trip
            </button>
          </>
        )}

        {trip.status === "Completed" && (
          <>
            <button
              type="button"
              onClick={() => onBookAgain(trip)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#07543B] px-3 py-2.5 text-sm font-semibold text-[#07543B] hover:bg-[#EAF3ED] lg:flex-none"
            >
              <RefreshCw size={16} />
              Book Again
            </button>

            <button
              type="button"
              onClick={() => onShare(trip)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#07543B] px-3 py-2.5 text-sm font-semibold text-[#07543B] hover:bg-[#EAF3ED] lg:flex-none"
            >
              <Share2 size={16} />
              Share Trip
            </button>
          </>
        )}

        {trip.status === "Cancelled" && (
          <button
            type="button"
            onClick={() => onDelete(trip.id)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-400 px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 lg:flex-none"
          >
            <Trash2 size={16} />
            Delete Trip
          </button>
        )}
      </div>
    </article>
  );
}

export default TripCard;
