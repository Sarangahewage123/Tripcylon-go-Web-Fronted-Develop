
function ProfileHero() {
  return (
    <section
      className="relative flex min-h-[170px] items-center overflow-hidden rounded-[18px] bg-cover bg-center px-6 py-7 sm:min-h-[190px] sm:px-9"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.75) 36%, rgba(255,255,255,0.03) 75%), url("/images/profile-hero.jpeg")`,
      }}
    >
      <div className="relative z-10 max-w-md">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#064B35] sm:text-5xl">
          My Profile
        </h1>
        <p className="mt-2 max-w-sm text-base font-medium leading-6 text-gray-900 sm:text-lg">
          Manage your account information and travel preferences.
        </p>
        <div className="mt-4 h-1.5 w-28 -rotate-3 rounded-full bg-[#F5B82E]" />
      </div>
    </section>
  );
}

export default ProfileHero;
