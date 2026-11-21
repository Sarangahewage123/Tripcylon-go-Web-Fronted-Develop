
import { Link } from "react-router-dom";
import { loginHero } from "../../data/Auth";

function LoginHero() {
  return (
    <section
      className="relative flex min-h-[650px] w-full flex-col justify-between overflow-hidden bg-cover bg-center bg-no-repeat px-8 py-8 text-white md:px-12 lg:min-h-screen lg:w-[52%] lg:px-16 lg:py-10"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(0, 35, 24, 0.58), rgba(0, 35, 24, 0.12)), url("${loginHero.image}")`,
      }}
    >
      {/* Logo */}
      <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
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
            {loginHero.tagline}
          </p>
        </div>
      </Link>

      {/* Welcome Content */}
      <div className="relative z-10 my-16 max-w-xl lg:my-0">
        <h2 className="text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl">
          {loginHero.welcome}
          <span className="mt-1 block text-5xl font-extrabold text-[#F4C56A] sm:text-6xl xl:text-7xl">
            {loginHero.highlight}
          </span>
        </h2>

        <div className="mt-3 h-2 w-36 -rotate-2 rounded-full bg-[#F4C56A]" />

        <p className="mt-7 max-w-md text-lg font-medium leading-relaxed text-white sm:text-xl">
          {loginHero.description}
        </p>
      </div>

      {/* Feature Highlights */}
      <div className="relative z-10 grid max-w-lg grid-cols-3 divide-x divide-white/70">
        {loginHero.features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={index}
              className="flex flex-col items-center px-2 py-2 text-center"
            >
              <Icon
                size={32}
                strokeWidth={2.2}
                className="mb-2 text-[#F4C56A]"
              />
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
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-[120px] w-full sm:h-[150px]">
        <svg
          viewBox="0 0 800 150"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 55 C160 0 230 115 390 85 C550 55 650 120 800 40 L800 150 L0 150 Z"
            fill="#06442F"
            fillOpacity="0.85"
          />
        </svg>
      </div>
    </section>
  );
}

export default LoginHero;
