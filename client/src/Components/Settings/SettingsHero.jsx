
import { Settings } from "lucide-react";

function SettingsHero() {
  return (
    <section
      className="relative flex min-h-[165px] items-center overflow-hidden rounded-[18px] bg-cover bg-center px-6 py-7 sm:min-h-[190px] sm:px-9"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.78) 38%, rgba(255,255,255,0.02) 78%), url("/images/setting-hero.jpeg")`,
      }}
    >
      <div className="relative z-10 max-w-md">
        <div className="flex flex-wrap items-center gap-3">
          <Settings
            size={48}
            strokeWidth={2.5}
            className="fill-[#064B35] text-[#064B35]"
          />

          <h1 className="text-3xl font-extrabold tracking-tight text-[#064B35] sm:text-4xl">
            Account Settings
          </h1>
        </div>

        <p className="mt-3 max-w-sm text-base font-medium leading-6 text-gray-900 sm:text-lg">
          Manage your account preferences, security and more.
        </p>

        <div className="mt-3 h-1.5 w-32 -rotate-3 rounded-full bg-[#F5B82E]" />
      </div>
    </section>
  );
}

export default SettingsHero;
