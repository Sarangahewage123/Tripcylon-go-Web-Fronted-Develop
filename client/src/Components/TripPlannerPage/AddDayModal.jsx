
import { useState } from "react";
import { X, CalendarDays } from "lucide-react";
import { tripPlannerContent } from "../../data/TripPlanner";

function AddDayModalContent({ onClose, onAdd, defaultDate = "" }) {
  const [date, setDate] = useState(
    typeof defaultDate === "string" ? defaultDate : ""
  );

  const content = tripPlannerContent.addDayModal;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!date) return;

    onAdd(date);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">
              {content?.title || "Add a New Day"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {content?.description || "Choose a date for your itinerary."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <label
            htmlFor="trip-day-date"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            {content?.dateLabel || "Select Date"}
          </label>

          <div className="relative">
            <CalendarDays
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="trip-day-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              required
            />
          </div>

          {/* Actions */}
          <div className="mt-7 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              {content?.cancelButton || "Cancel"}
            </button>

            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              {content?.addButton || "Add Day"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AddDayModal(props) {
  if (!props.open) return null;

  return (
    <AddDayModalContent
      key={String(props.defaultDate || "")}
      onClose={props.onClose}
      onAdd={props.onAdd}
      defaultDate={props.defaultDate}
    />
  );
}
