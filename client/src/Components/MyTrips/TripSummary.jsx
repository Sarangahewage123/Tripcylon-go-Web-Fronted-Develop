
import {
  BarChart3,
  Plane,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

function TripSummary({ total, upcoming, completed }) {
  return (
    <div className="rounded-[20px] border border-[#E4E9D9] bg-gradient-to-br from-[#E8F1DF] to-[#F8F7EF] p-5 shadow-sm">
      <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#123F30]">
        <BarChart3 size={25} />
        Trip Summary
      </h2>

      <div className="mt-4 divide-y divide-[#DDE4D5]">
        <div className="flex items-center gap-5 py-4">
          <Plane size={34} className="text-[#07543B]" />
          <div>
            <p className="text-2xl font-extrabold text-[#17252D]">
              {total}
            </p>
            <p className="text-sm text-gray-600">Total Trips</p>
          </div>
        </div>

        <div className="flex items-center gap-5 py-4">
          <CalendarDays size={34} className="text-[#07543B]" />
          <div>
            <p className="text-2xl font-extrabold text-[#17252D]">
              {upcoming}
            </p>
            <p className="text-sm text-gray-600">Upcoming Trip</p>
          </div>
        </div>

        <div className="flex items-center gap-5 py-4">
          <CheckCircle2 size={36} className="text-[#07543B]" />
          <div>
            <p className="text-2xl font-extrabold text-[#17252D]">
              {completed}
            </p>
            <p className="text-sm text-gray-600">Completed Trip</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TripSummary;
