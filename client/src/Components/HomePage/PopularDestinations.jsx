
import { destinationData, homeContent } from "../../data/Home";
import DestinationCard from "./DestinationCard";

export default function PopularDestinations() {
  const { destinations } = homeContent;

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-16">
      <div className="mb-7 max-w-2xl">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
          <span className="h-0.5 w-5 bg-emerald-700" />
          {destinations.eyebrow}
        </p>

        <h2 className="mt-3 font-serif text-3xl font-bold text-emerald-950 sm:text-4xl">
          {destinations.title}
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
          {destinations.description}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {destinationData.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
          />
        ))}
      </div>
    </section>
  );
}
