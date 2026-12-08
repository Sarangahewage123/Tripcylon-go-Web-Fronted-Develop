
import { Link } from "react-router-dom";
import { loginHero } from "../../data/Auth";
import authHeroImage from "../../assets/LoginPage/auth-hero.jpeg";

function ForgotPasswordHero() {
  return (
    <section className="relative flex min-h-[430px] h-full w-full flex-col justify-between overflow-hidden px-7 py-8 text-white sm:px-10 lg:min-h-screen lg:px-12 lg:py-10">

      {/* background image */}
      <img
        src={authHeroImage}
        alt="Sri Lankan travel landscape"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* image overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#002318]/35 via-[#002318]/45 to-[#002318]/85" />

      {/* logo */}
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

      {/* hero content */}
      <div className="relative z-10 my-12 max-w-xl lg:my-0">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#F4C56A]">
          Account Recovery
        </p>

        <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
          Forgot Your

          <span className="block text-[#F4C56A]">
            Password?
          </span>
        </h2>

        {/* gold underline */}
        <div className="mt-5 h-2 w-48 -rotate-2 rounded-full bg-[#F4C56A]" />

        <p className="mt-7 max-w-md text-base font-medium leading-relaxed text-white sm:text-lg">
          No worries! Enter your registered email and
          we’ll send you a verification code.
        </p>

        <p className="mt-10 font-serif text-2xl italic text-[#F4C56A] sm:text-3xl">
          Let’s Get You
          <br />
          Back on Your Journey!
        </p>

      </div>
    </section>
  );
}

export default ForgotPasswordHero;
