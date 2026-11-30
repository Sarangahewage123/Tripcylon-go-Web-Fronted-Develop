
import {
  CalendarDays,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const filterIcons = {
  All: CalendarDays,
  Upcoming: CalendarDays,
  Completed: CheckCircle2,
  Cancelled: XCircle,
};

function TripFilters({ activeFilter, onFilterChange, counts }) {
  const filters = [
    { label: "All Trips", value: "All" },
    { label: "Upcoming", value: "Upcoming" },
    { label: "Completed", value: "Completed" },
    { label: "Cancelled", value: "Cancelled" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => {
        const Icon = filterIcons[filter.value];
        const isActive = activeFilter === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onFilterChange(filter.value)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-bold transition sm:px-5 ${
              isActive
                ? "border-[#06442F] bg-[#06442F] text-white shadow-sm"
                : "border-[#E7E5DD] bg-[#F3F1E9] text-gray-700 hover:border-[#06442F] hover:text-[#06442F]"
            }`}
          >
            <Icon size={18} />
            {filter.label}
            <span>({counts[filter.value]})</span>
          </button>
        );
      })}
    </div>
  );
}

export default TripFilters;
