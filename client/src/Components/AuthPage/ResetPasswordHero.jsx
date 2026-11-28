
import { Link } from "react-router-dom";
import { loginHero } from "../../data/Auth";
import authHeroImage from "../../assets/LoginPage/auth-hero.jpeg";

function ResetPasswordHero() {
  return (
    <section className="relative isolate flex min-h-[550px] h-full w-full flex-col justify-between overflow-hidden px-7 py-8 text-white sm:px-10 lg:min-h-screen lg:px-12 lg:py-10">

      {/* Background Image */}
      <img
        src={authHeroImage}
        alt="Beautiful Sri Lankan landscape"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#002318]/25 via-[#002318]/35 to-[#002318]/85" />

      {/* Logo */}
      <Link
        to="/"
        className="relative z-10 flex w-fit items-center gap-3"
      >
        <img
          src={loginHero.logo}
          alt="TripCylon Go Logo"
          className="h-12 w-auto object-contain sm:h-14"
        />

        <div>
          <h1 className="text-xl font-extrabold sm:text-2xl">
            TripCylon Go
          </h1>

          <p className="text-xs font-medium tracking-wide sm:text-sm">
            Explore Sri Lanka
          </p>
        </div>
      </Link>

      {/* Hero Content */}
      <div className="relative z-10 my-12 max-w-xl lg:my-0">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#F4C56A]">
          Account Security
        </p>

        <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
          Reset Your

          <span className="block text-[#F4C56A]">
            Password
          </span>
        </h2>

        {/* Gold Underline */}
        <div className="mt-5 h-2 w-56 -rotate-2 rounded-full bg-[#F4C56A]" />

        <p className="mt-7 max-w-md text-base font-medium leading-relaxed text-white sm:text-lg">
          Create a new password to keep your account
          secure and continue exploring Sri Lanka.
        </p>

        <div className="mt-10 max-w-xs">
          <p className="font-serif text-3xl font-bold italic leading-tight text-white sm:text-4xl">
            Travel More,
            <br />
            <span className="ml-10 text-[#F4C56A]">
              Live Better
            </span>
          </p>

          <div className="ml-16 mt-3 h-1.5 w-40 -rotate-6 rounded-full bg-[#F4C56A]" />
        </div>

      </div>

      {/* Bottom Green Decoration */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-16 w-full sm:h-20">
        <svg
          viewBox="0 0 800 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 65 C150 15 250 90 400 65 C550 40 650 90 800 35 L800 100 L0 100 Z"
            fill="#06442F"
            fillOpacity="0.95"
          />
        </svg>
      </div>

    </section>
  );
}

export default ResetPasswordHero;
