
import { Link } from "react-router-dom";
import { quickActions } from "../../data/Dashboard";

function QuickActions() {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-[#101D19] sm:text-xl">
        <span className="text-[#06442F]">🚀</span>
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => {
          const Icon = action.icon;

          const isWide = action.theme === "wide";
          const isDark = action.theme === "dark";

          return (
            <Link
              key={action.title}
              to={action.link}
              className={`flex min-h-[85px] flex-col items-center justify-center gap-2 rounded-2xl border px-3 py-4 text-center transition hover:-translate-y-1 hover:shadow-md ${
                isWide ? "col-span-2" : ""
              } ${
                isDark
                  ? "border-[#06442F] bg-[#06442F] text-white hover:bg-[#0b6342]"
                  : "border-[#cce0ca] bg-[#E7F1E3] text-[#123D2B] hover:bg-[#dcebd8]"
              }`}
            >
              <Icon size={27} strokeWidth={2.2} />

              <span className="text-xs font-bold sm:text-sm">
                {action.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default QuickActions;
