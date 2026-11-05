import { MapPin, Clock, Check } from "lucide-react";
import { tripPlannerContent } from "../../data/TripPlanner";

function DestinationCard({ destination, selected, onToggle }) {
  const content = tripPlannerContent.destinations;

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-700">
          {destination.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-slate-800">
          {destination.name}
        </h3>

        <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
          <MapPin size={13} />
          {destination.region}
        </p>

        <p className="mt-3 min-h-10 text-sm leading-5 text-gray-600">
          {destination.shortDescription}
        </p>

        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
          <Clock size={14} />
          {destination.duration}
        </div>

        <button
          type="button"
          onClick={() => onToggle(destination.id)}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            selected
              ? "border border-emerald-600 bg-emerald-50 text-emerald-700"
              : "bg-emerald-600 text-white hover:bg-emerald-700"
          }`}
        >
          {selected ? <Check size={16} /> : null}
          {selected ? content.addedButton : content.addButton}
        </button>
      </div>
    </article>
  );
}

export default DestinationCard;