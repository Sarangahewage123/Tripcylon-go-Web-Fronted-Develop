
import {
  Crown,
  CalendarDays,
  Plane,
  Heart,
} from "lucide-react";
import { accountSummary } from "../../data/Settings";

function AccountSummary() {
  const stats = [
    {
      label: "Member Since",
      value: accountSummary.memberSince,
      icon: CalendarDays,
    },
    {
      label: "Total Trips",
      value: accountSummary.totalTrips,
      icon: Plane,
    },
    {
      label: "Favorite Places",
      value: accountSummary.favoritePlaces,
      icon: Heart,
    },
  ];

  return (
    <section className="overflow-hidden rounded-2xl border border-[#E1E8D8] bg-gradient-to-br from-[#EEF5E7] to-[#E5F0DC] shadow-sm">
      <div className="p-5">
        <h3 className="flex items-center gap-3 font-bold text-[#17422E]">
          <Crown size={25} className="fill-[#064B35] text-[#064B35]" />
          Account Summary
        </h3>

        <div className="mt-5 flex flex-col items-center text-center">
          <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#16834D] bg-white text-3xl font-bold text-[#064B35] shadow-sm">
            SH
          </div>

          <h4 className="mt-3 font-extrabold text-[#142B25]">
            {accountSummary.name}
          </h4>

          <p className="mt-1 break-all text-xs text-gray-600">
            {accountSummary.email}
          </p>
        </div>
      </div>

      <div className="border-t border-[#D8E4D1] px-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 border-b border-[#D8E4D1] py-3 last:border-b-0"
            >
              <Icon
                size={20}
                className="shrink-0 fill-[#064B35] text-[#064B35]"
              />

              <span className="flex-1 text-sm font-semibold text-[#17422E]">
                {stat.label}
              </span>

              <span className="text-sm font-bold text-[#142B25]">
                {stat.value}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default AccountSummary;
