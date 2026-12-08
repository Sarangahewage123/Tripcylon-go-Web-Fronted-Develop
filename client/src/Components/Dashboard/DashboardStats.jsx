
import { dashboardStats } from "../../data/Dashboard";

const themeStyles = {
  green: "bg-[#EAF4E7] text-[#145D38]",
  blue: "bg-[#E7F0FC] text-[#1765AE]",
  yellow: "bg-[#FFF1D9] text-[#94620C]",
};

function DashboardStats() {
  return (
    <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      {dashboardStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className={`relative flex min-h-[94px] items-center gap-3 overflow-hidden rounded-2xl p-4 shadow-sm sm:gap-5 sm:px-5 ${themeStyles[stat.theme]}`}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current/10 bg-white/60 sm:h-[58px] sm:w-[58px]">
              <Icon size={27} strokeWidth={2.5} />
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-extrabold leading-none text-[#101C19] sm:text-3xl">
                {stat.value}
              </h3>

              <p className="mt-1 text-xs font-semibold text-gray-800 sm:text-sm">
                {stat.title}
              </p>
            </div>

            <div className="absolute -bottom-9 -right-3 h-20 w-20 rounded-full bg-white/30" />
          </div>
        );
      })}
    </section>
  );
}

export default DashboardStats;
