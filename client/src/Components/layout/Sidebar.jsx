
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  CalendarDays,
  Heart,
  Bell,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";

import logo from "../../assets/LoginPage/logo.png";
import { sidebarLinks } from "../../data/Dashboard";

const iconMap = {
  Home,
  CalendarDays,
  Heart,
  Bell,
  UserRound,
  Settings,
};

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[214px] flex-col overflow-hidden bg-[#06442F] text-white lg:flex">

      {/* Logo Section */}
      <Link
        to="/"
        className="flex h-[160px] flex-col items-center justify-center gap-3 px-4"
      >
        <img
          src={logo}
          alt="TripCylon Go Logo"
          className="h-[75px] w-[75px] rounded-2xl border-2 border-white/30 bg-white object-contain p-1 shadow-lg"
        />

        <div className="text-center">
          <h1 className="text-xl font-extrabold tracking-tight">
            TripCylon Go
          </h1>

          <p className="mt-0.5 text-xs font-medium text-white/80">
            Explore Sri Lanka
          </p>
        </div>
      </Link>

      {/* Navigation */}
      <nav className="relative z-10 mt-5 flex-1 space-y-2 px-2.5">
        {sidebarLinks.map((item) => {
          const Icon = iconMap[item.icon];

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `flex min-h-[58px] items-center gap-4 rounded-2xl px-5 transition ${
                  isActive
                    ? "border-l-[4px] border-[#F4C56A] bg-[#176442] text-white"
                    : "text-white/90 hover:bg-white/10"
                }`
              }
            >
              {Icon && <Icon size={23} strokeWidth={2.2} />}

              <span className="flex-1 text-sm font-semibold">
                {item.label}
              </span>

              {item.badge && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="relative z-10 mx-6 mb-7 border-t border-white/20 pt-5">
        <button
          type="button"
          onClick={() => {
            // Connect logout functionality here.
          }}
          className="flex w-full items-center gap-4 rounded-xl px-3 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <LogOut size={23} />
          Log Out
        </button>
      </div>

      {/* Bottom Decoration */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-[#a5a85d]/30 to-transparent" />

    </aside>
  );
}

export default Sidebar;
