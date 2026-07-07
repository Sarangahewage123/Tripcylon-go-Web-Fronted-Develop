import heroBg from "../assets/hero-bg-img.png";

function Hero() {
  return (
    <div
      className="
        relative
        h-screen
        w-full
        overflow-hidden
        font-[Arial,sans-serif]
        m-0
        bg-cover
        bg-center
        bg-no-repeat
      "
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >

      {/* Dark Overlay */}
      <div
        className="
          absolute
          inset-0
          bg-black/50
          flex
          flex-col
          justify-center
          items-center
          text-white
          text-center
          p-5
        "
      >

        {/* Title */}
        <h1
          className="
            text-[4rem]
            font-bold
            tracking-[2px]
            text-center
            pl-[80px]
            w-full
            pt-[5px]
            max-md:text-[2.5rem]
          "
        >
          Discover the Pearl of <br />
          the Indian Ocean
        </h1>


        {/* Description */}
        <p
          className="
            text-[14px]
            tracking-[1px]
            text-center
            w-full
            pl-[80px]
            mt-[10px]
            opacity-90
            max-md:text-[1rem]
          "
        >
          Discover the soul of Sri Lanka — a journey through paradise where golden beaches <br />
          meet misty mountains, tropical shores blend with ancient wonders, and culture,
          <br />
          waterfalls, jungles, and heritage come together on a breathtaking island.
        </p>

      </div>

    </div>
  );
}

export default Hero;