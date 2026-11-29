
import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Plane,
} from "lucide-react";
import { upcomingTrips } from "../../data/Dashboard";

function UpcomingTrips() {
  return (
    <section className="rounded-2xl border border-[#eae8e1] bg-white p-4 shadow-sm sm:p-5">

      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#101D19] sm:text-xl">
          <CalendarDays className="text-[#06442F]" size={23} />
          Upcoming Trips
        </h2>

        <Link
          to="/my-trips"
          className="flex items-center gap-1 text-sm font-bold text-[#06442F] hover:underline"
        >
          View All <ArrowRight size={17} />
        </Link>
      </div>

      <div className="space-y-4">
        {upcomingTrips.map((trip) => (
          <article
            key={trip.id}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <img
              src={trip.image}
              alt={trip.title}
              className="h-[145px] w-full rounded-xl object-cover sm:w-[38%]"
            />

            <div className="flex min-w-0 flex-1 flex-col justify-between">

              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-gray-900 sm:text-lg">
                    {trip.title}
                  </h3>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
                    {trip.status}
                  </span>
                </div>

                <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <CalendarDays size={16} />
                  {trip.date}
                </p>

                <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} />
                  {trip.location}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  to={trip.detailsLink}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#07543B] px-3 py-2.5 text-xs font-bold text-[#06442F] transition hover:bg-[#edf5ef] sm:text-sm"
                >
                  <MapPin size={16} />
                  View Details
                </Link>

                <Link
                  to={trip.manageLink}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#06442F] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#0b6342] sm:text-sm"
                >
                  <Plane size={16} />
                  Manage Trip
                </Link>
              </div>

            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UpcomingTrips;
