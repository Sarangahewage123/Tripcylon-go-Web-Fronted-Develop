import { CheckCircle2, X } from "lucide-react";
import { tripPlannerContent } from "../../data/TripPlanner";

function TripSuccessModal({
  open,
  onClose,
  onViewTrips,
  onBackHome,
}) {
  if (!open) return null;

  const content = tripPlannerContent.success;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-white px-6 py-9 text-center shadow-2xl sm:px-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-400 hover:bg-gray-100"
        >
          <X size={20} />
        </button>

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 size={46} className="text-emerald-600" />
        </div>

        <h2 className="mt-6 text-2xl font-bold text-slate-800">
          {content.title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          {content.description}
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={onViewTrips}
            className="w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            {content.viewTrips}
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="w-full rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            {content.backHome}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TripSuccessModal;