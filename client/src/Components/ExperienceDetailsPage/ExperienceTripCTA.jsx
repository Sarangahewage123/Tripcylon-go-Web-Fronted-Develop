import { Heart, Leaf, ArrowRight, CalendarPlus } from "lucide-react";

export default function ExperienceTripCTA({
  experience,
  isFavorite,
  onToggleFavorite,
  onAddToTrip,
}) {
  return (
    <aside className="rounded-2xl bg-[#e5f0e7] p-6 text-center">
      <Leaf size={32} className="mx-auto text-[#07523e]" />

      <h2 className="mt-4 text-lg font-bold text-[#064333]">
        Make It Part of Your Sri Lankan Journey
      </h2>

      <p className="mt-2 text-sm leading-6 text-slate-600">
        Add this experience to your trip and create unforgettable memories.
      </p>

      <button
        onClick={onAddToTrip}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#064333] px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
      >
        <CalendarPlus size={16} />
        Add to My Trip
        <ArrowRight size={16} />
      </button>

      <div className="my-4 flex items-center gap-3 text-xs text-slate-500">
        <span className="h-px flex-1 bg-slate-300" />
        or
        <span className="h-px flex-1 bg-slate-300" />
      </div>

      <button
        onClick={onToggleFavorite}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#07523e] px-4 py-3 text-sm font-semibold text-[#064333] transition hover:bg-white"
      >
        <Heart
          size={16}
          fill={isFavorite ? "currentColor" : "none"}
        />
        {isFavorite ? "Saved to Favorites" : "Save to Favorites"}
      </button>

      <p className="mt-4 text-xs text-slate-500">
        Estimated price from ${experience.price} per person.
      </p>
    </aside>
  );
}