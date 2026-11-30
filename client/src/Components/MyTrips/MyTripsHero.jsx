
function MyTripsHero() {
  return (
    <section
      className="relative flex min-h-[190px] items-center overflow-hidden rounded-[20px] bg-cover bg-center px-7 py-8 sm:min-h-[210px] sm:px-10"
      style={{
        backgroundImage: "url('/images/sigiriya-1.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/65 to-transparent" />

      <div className="relative z-10 max-w-[430px]">
        <h1 className="text-4xl font-extrabold text-[#06442F] sm:text-5xl">
          My Trips
        </h1>

        <p className="mt-3 max-w-sm text-sm font-medium text-gray-800 sm:text-base">
          View and manage all your travel plans in one place.
        </p>

        <div className="mt-3 h-1 w-28 -rotate-3 rounded-full bg-[#E9B94F]" />
      </div>

      <div className="absolute bottom-7 right-8 hidden -rotate-6 text-2xl font-bold italic text-white drop-shadow-lg md:block lg:text-3xl">
        Explore Sri Lanka
        <div className="ml-5 mt-2 h-1 w-32 rotate-[-8deg] rounded-full bg-[#F3C34E]" />
      </div>
    </section>
  );
}

export default MyTripsHero;
