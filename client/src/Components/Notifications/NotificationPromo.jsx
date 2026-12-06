
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function NotificationPromo() {
  return (
    <section
      className="relative flex min-h-[230px] flex-col justify-end overflow-hidden rounded-2xl bg-cover bg-center p-5 text-white shadow-sm"
      style={{
        backgroundImage: `linear-gradient(0deg, rgba(0,45,38,0.82), rgba(0,45,38,0.05) 85%), url("/images/gallefort2.jpeg")`,
      }}
    >
      <div className="relative z-10">
        <h3 className="max-w-[180px] font-serif text-3xl italic leading-tight">
          Explore
          <br />
          Sri Lanka
        </h3>

        <Link
          to="/destinations"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F6C62F] px-4 py-2.5 text-xs font-bold text-[#173A29] transition hover:bg-white"
        >
          Discover More
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default NotificationPromo;
