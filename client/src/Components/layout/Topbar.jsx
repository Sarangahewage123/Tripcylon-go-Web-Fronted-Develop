
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { dashboardUser } from "../../data/Dashboard";

function Topbar({ onMenuClick, menuOpen }) {
  const [search, setSearch] = useState("");

  return (
    <header className="sticky top-0 z-30 flex h-[76px] w-full items-center justify-between gap-3 border-b border-[#e9e6dc] bg-[#FCFAF5]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">

      {/* Mobile Menu */}
      <button
        type="button"
        onClick={onMenuClick}
        className="rounded-lg p-2 text-[#06442F] hover:bg-[#eaf1e8] lg:hidden"
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Search */}
      <div className="relative hidden w-full max-w-[410px] sm:block">
        <Search
          size={22}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700"
        />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search destinations..."
          className="h-[48px] w-full rounded-full border border-[#e7e4dc] bg-white/80 pl-12 pr-5 text-sm outline-none transition focus:border-[#07543B] focus:ring-2 focus:ring-[#07543B]/10"
        />
      </div>

      {/* Right Actions */}
      <div className="ml-auto flex items-center gap-4 sm:gap-6">

        {/* Notifications */}
        <Link
          to="/notifications"
          className="relative rounded-full p-2 text-[#10251f] transition hover:bg-[#eaf1e8]"
          aria-label="Notifications"
        >
          <Bell size={23} />

          {dashboardUser.notificationCount > 0 && (
            <span className="absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
              {dashboardUser.notificationCount}
            </span>
          )}
        </Link>

        {/* Profile */}
        <Link
          to="/profile"
          className="flex items-center gap-2.5"
        >
          <img
            src={dashboardUser.avatar}
            alt={dashboardUser.name}
            className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
          />

          <span className="hidden text-sm font-semibold text-gray-900 md:block">
            {dashboardUser.name}
          </span>

          <ChevronDown
            size={17}
            className="hidden text-gray-700 md:block"
          />
        </Link>

      </div>
    </header>
  );
}

export default Topbar;
