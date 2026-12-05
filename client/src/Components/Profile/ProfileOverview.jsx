
import { useRef } from "react";
import {
  Camera,
  CheckCircle,
  Mail,
  Phone,
  CalendarDays,
  Pencil,
  Plane,
} from "lucide-react";

function ProfileOverview({ profile, photo, setPhoto, isEditing, setIsEditing }) {
  const fileInputRef = useRef(null);

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPhoto(imageUrl);
    }
  };

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm sm:p-6">
      <div className="pointer-events-none absolute bottom-0 right-0 h-28 w-1/3 bg-gradient-to-l from-[#E5F3E5] to-transparent" />

      <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center">
        <div className="flex shrink-0 items-center gap-4">
          <div className="relative">
            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-[#E5F3E5] bg-[#DCEFE0] text-3xl font-bold text-[#064B35]">
              {photo ? (
                <img
                  src={photo}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                "SH"
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload profile photo"
              className="absolute bottom-0 right-0 rounded-full border-4 border-white bg-[#064B35] p-2 text-white shadow-md transition hover:bg-[#086344]"
            >
              <Camera size={17} />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl font-extrabold text-[#102D24]">
              {profile.fullName}
            </h2>
            <CheckCircle
              size={21}
              className="fill-[#16834D] text-white"
            />
          </div>

          <div className="mt-2 flex flex-col gap-2 text-sm text-gray-600 sm:text-base">
            <p className="flex items-center gap-2">
              <Mail size={18} className="shrink-0 text-[#064B35]" />
              <span className="break-all">{profile.email}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone size={18} className="text-[#064B35]" />
              {profile.phone}
            </p>
          </div>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#E4F3DF] px-3 py-2 text-xs font-semibold text-[#174B32] sm:text-sm">
            <CalendarDays size={17} />
            Member Since: {profile.memberSince}
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-start gap-3 lg:items-end">
          <Plane size={27} className="hidden text-[#064B35] lg:block" />
          <button
            type="button"
            onClick={() => setIsEditing(!isEditing)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#064B35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#043C2A]"
          >
            <Pencil size={17} />
            {isEditing ? "Stop Editing" : "Edit Profile"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProfileOverview;
