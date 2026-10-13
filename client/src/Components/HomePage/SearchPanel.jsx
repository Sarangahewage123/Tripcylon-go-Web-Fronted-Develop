
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CalendarDays, Compass, Search } from "lucide-react";
import { homeContent } from "../../data/Home";

export default function SearchPanel() {
  const navigate = useNavigate();
  const { search } = homeContent;

  const [destination, setDestination] = useState("");
  const [style, setStyle] = useState("");
  const [date, setDate] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    const params = new URLSearchParams();

    if (destination.trim()) params.set("q", destination.trim());
    if (style) params.set("style", style);
    if (date) params.set("date", date);

    navigate(`/destinations?${params.toString()}`);
  }

  return (
    <div id="destination-search" className="relative z-10 mx-auto -mt-8 max-w-6xl px-4 sm:-mt-10">
      <form
        onSubmit={handleSearch}
        className="grid gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl shadow-gray-900/10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_auto] lg:p-5"
      >
        <label className="flex min-w-0 items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
          <MapPin className="shrink-0 text-emerald-800" size={21} />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-gray-800">
              {search.destinationLabel}
            </span>
            <input
              id="destination-input"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              placeholder={search.destinationPlaceholder}
              className="mt-1 w-full min-w-0 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
          <Compass className="shrink-0 text-emerald-800" size={21} />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-gray-800">
              {search.styleLabel}
            </span>
            <select
              value={style}
              onChange={(event) => setStyle(event.target.value)}
              className="mt-1 w-full bg-transparent text-sm text-gray-500 outline-none"
            >
              <option value="">{search.stylePlaceholder}</option>
              {search.styles.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-3">
          <CalendarDays className="shrink-0 text-emerald-800" size={21} />
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-gray-800">
              {search.dateLabel}
            </span>
            <input
              type="date"
              value={date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(event) => setDate(event.target.value)}
              className="mt-1 w-full min-w-0 bg-transparent text-sm text-gray-500 outline-none"
            />
          </span>
        </label>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-4 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          <Search size={18} />
          {search.buttonText}
        </button>
      </form>
    </div>
  );
}
