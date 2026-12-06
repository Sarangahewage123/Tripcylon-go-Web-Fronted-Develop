
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function SettingsPromo() {
  return (
    <section
      className="relative flex min-h-[205px] flex-col justify-end overflow-hidden rounded-2xl bg-cover bg-center p-5 text-white shadow-sm"
      style={{
        backgroundImage: `linear-gradient(0deg, rgba(0,45,38,0.85), rgba(0,45,38,0.05) 85%), url("/images/gallefort2.jpeg")`,
      }}
    >
      <div className="relative z-10">
        <h3 className="font-serif text-3xl italic leading-tight">
          Discover
          <br />
          Sri Lanka
        </h3>

        <p className="mt-2 text-sm">
          Your next adventure awaits!
        </p>

        <Link
          to="/destinations"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F5C52E] px-4 py-2.5 text-xs font-bold text-[#173A29] transition hover:bg-white"
        >
          Explore Destinations
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default SettingsPromo;
