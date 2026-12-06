
import { Bell } from "lucide-react";

function NotificationsHero() {
  return (
    <section
      className="relative flex min-h-[175px] items-center overflow-hidden rounded-[18px] bg-cover bg-center px-6 py-7 sm:min-h-[210px] sm:px-10"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.78) 35%, rgba(255,255,255,0.03) 78%), url("/images/notifi-hero.jpeg")`,
      }}
    >
      <div className="relative z-10 max-w-md">
        <div className="flex items-center gap-4">
          <Bell
            size={49}
            strokeWidth={2.5}
            fill="#064B35"
            className="text-[#064B35]"
          />

          <h1 className="text-4xl font-extrabold tracking-tight text-[#064B35] sm:text-5xl">
            Notifications
          </h1>
        </div>

        <p className="mt-3 max-w-sm text-base font-medium leading-6 text-gray-900 sm:text-lg">
          Stay updated with your trips, offers and important updates.
        </p>

        <div className="mt-3 h-1.5 w-32 -rotate-3 rounded-full bg-[#F5B82E]" />
      </div>
    </section>
  );
}

export default NotificationsHero;
