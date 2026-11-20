
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Plane } from "lucide-react";
import { whoWeAre } from "../../data/About";

export default function WhoWeAre() {
  return (
    <section className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-emerald-800" />
          <span className="font-bold text-emerald-900">
            {whoWeAre.eyebrow}
          </span>
        </div>

        <h2 className="text-3xl font-extrabold leading-tight text-[#092c2b] sm:text-4xl">
          {whoWeAre.title}
        </h2>

        <p className="mt-4 max-w-xl text-base leading-7 text-slate-700">
          {whoWeAre.description}
        </p>

        <Link
          to={whoWeAre.link}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 hover:shadow-lg"
        >
          {whoWeAre.button}
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="relative mx-auto grid w-full max-w-xl grid-cols-2 items-center gap-3 lg:pl-4">
        <div className="absolute -left-5 bottom-2 -z-10 h-28 w-28 rounded-full bg-[#e2ecd7] blur-2xl" />

        <div className="overflow-hidden rounded-2xl border-4 border-white shadow-xl">
          <img
            src={whoWeAre.images[0].src}
            alt={whoWeAre.images[0].alt}
            className="h-44 w-full object-cover sm:h-56"
          />
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border-4 border-white shadow-xl">
          <img
            src={whoWeAre.images[1].src}
            alt={whoWeAre.images[1].alt}
            className="h-44 w-full object-cover sm:h-56"
          />
        </div>

        <div className="col-span-2 mx-auto -mt-8 w-2/3 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:w-3/5">
          <img
            src={whoWeAre.images[2].src}
            alt={whoWeAre.images[2].alt}
            className="h-32 w-full object-cover sm:h-40"
          />
        </div>

        <div className="absolute -right-3 -top-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-900 shadow-md">
          <Leaf size={24} />
        </div>

        <Plane
          size={30}
          className="absolute -bottom-5 right-3 rotate-[-25deg] text-emerald-800"
        />
      </div>
    </section>
  );
}
