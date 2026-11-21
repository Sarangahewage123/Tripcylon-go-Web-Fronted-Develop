
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import Navlogo from "../../assets/Navlogo.png";

const links = [
  { label: "Home", to: "/" },
  { label: "Destinations", to: "/destinations" },
  { label: "Experiences", to: "/experiences" },
  { label: "Trip Planner", to: "/trip-planner" },
  { label: "Travel Guides", to: "/travel-guides" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative whitespace-nowrap text-sm transition-colors duration-200 ${
      isActive
        ? "font-semibold text-emerald-800 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-emerald-700"
        : "text-slate-600 hover:text-emerald-800"
    }`;

  const handleSearch = () => {
    document.getElementById("destination-search")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    document.getElementById("destination-input")?.focus();
  };

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-[#fffdf8]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
          aria-label="TripCylon Go Home"
        >
          <img
            src={Navlogo}
            alt="TripCylon Go"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            aria-label="Search destinations"
            onClick={handleSearch}
            className="rounded-full p-2 text-emerald-950 transition hover:bg-emerald-50"
          >
            <Search size={19} />
          </button>

          <Link
            to="/login"
            className="rounded-xl border border-emerald-800/20 px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-xl bg-emerald-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-900"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-emerald-950 transition hover:bg-emerald-50 xl:hidden"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-emerald-950/10 bg-[#fffdf8] px-5 py-4 xl:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={() => {
                closeMenu();
                handleSearch();
              }}
              className="flex items-center gap-2 py-1 text-left text-sm text-slate-600 hover:text-emerald-800"
            >
              <Search size={17} />
              Search Destinations
            </button>

            <div className="flex gap-3 border-t border-emerald-950/10 pt-4">
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex-1 rounded-xl border border-emerald-800/20 px-4 py-3 text-center text-sm font-semibold text-emerald-950"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMenu}
                className="flex-1 rounded-xl bg-emerald-800 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
