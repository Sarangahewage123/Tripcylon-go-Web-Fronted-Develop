
import { Link } from "react-router-dom";
import { loginHero, signupHero } from "../../data/Auth";

function SignupHero() {
  return (
    <section className="relative isolate flex min-h-[650px] h-full w-full flex-col justify-between overflow-hidden px-8 py-8 text-white md:px-12 lg:px-16 lg:py-10">

      {/* Background Image */}
      <img
  src={signupHero.image}
  alt="Beautiful Sri Lankan landscape"
  className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
/>

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#002318]/65 via-[#002318]/35 to-[#002318]/10" />

      {/* Logo */}
      <Link
        to="/"
        className="relative z-10 flex w-fit items-center gap-3"
      >
        <img
          src={loginHero.logo}
          alt="TripCylon Go Logo"
          className="h-14 w-auto object-contain"
        />

        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            TripCylon Go
          </h1>
          <p className="text-sm font-medium tracking-wide">
            Explore Sri Lanka
          </p>
        </div>
      </Link>

      {/* Welcome Content */}
      <div className="relative z-10 my-16 max-w-xl lg:my-0">
        <h2 className="text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
          {signupHero.welcome}
          <span className="mt-1 block text-5xl font-extrabold leading-tight text-[#F4C56A] sm:text-6xl xl:text-7xl">
            {signupHero.highlight}
          </span>
        </h2>

        <div className="mt-4 h-2 w-56 -rotate-2 rounded-full bg-[#F4C56A]" />

        <p className="mt-7 max-w-md text-lg font-medium leading-relaxed text-white sm:text-xl">
          {signupHero.description}
        </p>
      </div>

      {/* Feature Highlights */}
      <div className="relative z-10 grid max-w-xl grid-cols-2 gap-y-5 sm:grid-cols-4 sm:divide-x sm:divide-white/60">
        {signupHero.features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={index}
              className="flex flex-col items-center px-2 py-2 text-center"
            >
              <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full border border-[#F4C56A] bg-black/10">
                <Icon
                  size={30}
                  strokeWidth={2}
                  className="text-[#F4C56A]"
                />
              </div>

              <p className="text-sm font-semibold sm:text-base">
                {feature.title}
              </p>

              <p className="text-sm font-semibold sm:text-base">
                {feature.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom Green Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-[110px] w-full sm:h-[140px]">
        <svg
          viewBox="0 0 800 150"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 65 C150 5 250 115 400 85 C550 55 650 120 800 35 L800 150 L0 150 Z"
            fill="#06442F"
            fillOpacity="0.9"
          />
        </svg>
      </div>
    </section>
  );
}

export default SignupHero;
