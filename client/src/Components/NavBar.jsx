import Navlogo from "../assets/Navlogo.png";

function NavBar() {
  return (

<header
  className="
    h-[70px]
    bg-black/60
    backdrop-blur-[30px]
    border
    border-white/40
    flex
    justify-between
    items-center
    px-10
    shadow-[0_2px_10px_rgba(0,0,0,0.05)]
    sticky
    top-0
    z-[100]
  "
>
      {/* Left Side */}
      <div className="flex items-center gap-3">
        <img
          src={Navlogo}
          alt="logo"
          className="
            w-10
            h-10
            rounded-full
            object-cover
            border-2
            border-[#e5e7eb]
          "
        />

        <h2 className="text-[26px] font-bold text-whitesmoke text-white">
          TripCeylon Go
        </h2>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex gap-[25px]">
        <a
          href="/"
          className="
            text-white
            font-medium
            transition-all
            duration-300
            text-[#10b981]
            border-b-2
            border-[#10b981]
            pb-1
          "
        >
          Home
        </a>

        <a
          href="/"
          className="
            text-white
            font-medium
            transition-all
            duration-300
            hover:text-[#10b981]
          "
        >
          Explore
        </a>

        <a
          href="/"
          className="
            text-white
            font-medium
            transition-all
            duration-300
            hover:text-[#10b981]
          "
        >
          Destinations
        </a>

        <a
          href="/"
          className="
            text-white
            font-medium
            transition-all
            duration-300
            hover:text-[#10b981]
          "
        >
          Map
        </a>

        <a
          href="/"
          className="
            text-white
            font-medium
            transition-all
            duration-300
            hover:text-[#10b981]
          "
        >
          Hotels
        </a>

        <a
          href="/"
          className="
            text-white
            font-medium
            transition-all
            duration-300
            hover:text-[#10b981]
          "
        >
          Plan Trip
        </a>

        <a
          href="/"
          className="
            text-white
            font-medium
            transition-all
            duration-300
            hover:text-[#10b981]
          "
        >
          Contact
        </a>
      </nav>

      {/* Search */}
      <div
        className="
          flex
          items-center
          gap-[10px]
          px-4
          py-2
          rounded-full
          bg-white/40
          backdrop-blur-[12px]
          border
          border-white/50
          shadow-[0_4px_10px_rgba(0,0,0,0.08)]
          transition-all
          duration-300
          hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)]
          hover:-translate-y-[2px]
        "
      >
        <input
          type="text"
          placeholder="Explore..."
          className="
            w-full
            bg-transparent
            outline-none
            border-none
            text-[14px]
            text-[#181c1f]
            placeholder:text-[rgba(24,28,31,0.5)]
          "
        />
      </div>

      {/* Button */}
      <button
        className="
          relative
          overflow-hidden
          cursor-pointer
          border-none
          rounded-full
          bg-[#005072]
          text-white
          text-[14px]
          font-semibold
          px-[22px]
          py-[10px]
          shadow-[0_6px_15px_rgba(0,80,114,0.25)]
          transition-all
          duration-300
          hover:bg-[#006994]
          hover:scale-105
          hover:shadow-[0_10px_25px_rgba(0,80,114,0.35)]
          active:scale-95
        "
      >
        BOOK NOW
      </button>
    </header>
  );
}

export default NavBar;