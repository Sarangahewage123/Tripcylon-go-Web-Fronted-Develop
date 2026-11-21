import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { contactCTA } from "../../data/Contact";

export default function ContactCTA() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-5 sm:px-6 lg:px-8">
      <div className="relative flex flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0d402e] to-[#174e39] px-6 py-7 text-center text-white shadow-md sm:flex-row sm:px-10 sm:text-left">
        <div className="absolute -left-5 top-0 h-full w-24 rounded-full bg-white/5 blur-2xl" />

        <div className="relative flex items-center gap-4">
          <div className="hidden h-16 w-16 items-center justify-center rounded-full bg-white/10 sm:flex">
            <MapPin size={36} className="text-emerald-100" />
          </div>

          <div>
            <h2 className="text-lg font-bold sm:text-xl">
              {contactCTA.title}
            </h2>

            <p className="mt-1 text-sm text-white/80">
              {contactCTA.description}
            </p>
          </div>
        </div>

        <Link
          to={contactCTA.link}
          className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#173b30] transition hover:bg-amber-300"
        >
          {contactCTA.button}
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}