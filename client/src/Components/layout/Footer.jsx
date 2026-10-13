
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Mail,
  Phone,
  MapPin,
  Globe,
  Camera,
  Play,
  ArrowRight,
} from "lucide-react";
import {
  homeContent,
  footerNavigation,
} from "../../data/Home";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubscribe(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    // Frontend demo only; no email is sent.
    setMessage("Thanks! Newsletter integration will be added later.");
    setEmail("");
  }

  const content = homeContent.footer;

  return (
    <footer className="overflow-hidden bg-[#063e30] text-white">
      <div className="border-b border-white/10 bg-[#07523e]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
              <Mail size={23} />
            </span>
            <div>
              <p className="text-xs text-emerald-100">
                {homeContent.newsletter.eyebrow}
              </p>
              <h2 className="mt-1 text-xl font-bold">
                {homeContent.newsletter.title}
              </h2>
              <p className="mt-1 max-w-lg text-sm text-emerald-100">
                {homeContent.newsletter.description}
              </p>
            </div>
          </div>

          <div className="w-full md:max-w-md">
            <form
              onSubmit={handleSubscribe}
              className="flex overflow-hidden rounded-xl bg-white"
            >
              <input
                type="email"
                aria-label="Email address"
                placeholder={homeContent.newsletter.placeholder}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                className="min-w-0 flex-1 px-4 py-3 text-sm text-gray-900 outline-none"
                required
              />
              <button
                type="submit"
                className="flex shrink-0 items-center gap-2 bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
            {message && (
              <p role="status" className="mt-2 text-xs text-emerald-100">
                {message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <Compass size={30} className="text-emerald-300" />
            <span className="text-xl font-extrabold">
              TripCylon <span className="text-emerald-300">Go</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-emerald-100/75">
            {content.description}
          </p>

          <div className="mt-5 flex gap-3">
            {[
  { Icon: Globe, label: "Social media" },
  { Icon: Camera, label: "Instagram" },
  { Icon: Play, label: "YouTube" },
].map(({ Icon, label }) => (
  <a
    key={label}
    href="#"
    aria-label={label}
    onClick={(event) => event.preventDefault()}
    className="rounded-full bg-white/10 p-2 hover:bg-white/20"
  >
    <Icon size={17} />
  </a>
))}
          </div>
        </div>

        <div>
          <h3 className="font-bold">{content.quickLinksTitle}</h3>
          <ul className="mt-5 space-y-3 text-sm text-emerald-100/75">
            {footerNavigation.quickLinks.map((link) => (
              <li key={link.label}>
                <Link className="hover:text-white" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold">{content.destinationLinksTitle}</h3>
          <ul className="mt-5 space-y-3 text-sm text-emerald-100/75">
            {footerNavigation.destinations.map((link) => (
              <li key={link.label}>
                <Link className="hover:text-white" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold">{content.contactTitle}</h3>
          <ul className="mt-5 space-y-4 text-sm text-emerald-100/75">
            <li className="flex items-start gap-3">
              <Phone size={17} className="mt-0.5 shrink-0" />
              <span>{content.phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={17} className="mt-0.5 shrink-0" />
              <span>{content.email}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0" />
              <span>{content.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/15 px-5 py-5 text-xs text-emerald-100/70 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>{content.copyright}</p>
        <div className="flex gap-5">
          <Link to="/privacy" className="hover:text-white">
            {content.privacy}
          </Link>
          <Link to="/terms" className="hover:text-white">
            {content.terms}
          </Link>
        </div>
      </div>
    </footer>
  );
}
