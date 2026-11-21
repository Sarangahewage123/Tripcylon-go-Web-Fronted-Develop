
import { ourStory } from "../../data/About";

export default function OurStory() {
  return (
    <section className="grid items-center gap-8 py-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
      <div className="overflow-hidden rounded-3xl">
        <img
          src={ourStory.image}
          alt={ourStory.imageAlt}
          className="h-64 w-full object-cover transition duration-500 hover:scale-105 sm:h-80"
        />
      </div>

      <div className="lg:pl-5">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-emerald-800" />
          <span className="font-bold text-emerald-900">
            {ourStory.eyebrow}
          </span>
        </div>

        <h2 className="text-3xl font-extrabold leading-tight text-[#092c2b] sm:text-4xl">
          {ourStory.title}
        </h2>

        <p className="mt-4 text-base leading-7 text-slate-700">
          {ourStory.description}
        </p>
      </div>
    </section>
  );
}
