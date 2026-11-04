import { ArrowRight, BookmarkCheck, Sparkles } from "lucide-react";
import { tripPlannerContent } from "../../data/TripPlanner";

function SaveTripCTA({ onClick, disabled = false }) {
  const content = tripPlannerContent.saveTrip;

  return (
    <section className="relative overflow-hidden rounded-3xl bg-emerald-700 px-6 py-10 text-center text-white sm:px-12">
      <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />
      <div className="absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-white/10" />

      <div className="relative mx-auto max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-emerald-50">
          <Sparkles size={15} />
          {content.badge}
        </span>

        <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
          {content.title}
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-emerald-50/90 sm:text-base">
          {content.description}
        </p>

        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-emerald-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <BookmarkCheck size={18} />
          {content.button}
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}

export default SaveTripCTA;