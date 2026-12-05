
import { useState } from "react";
import { Save, ArrowRight } from "lucide-react";

import Sidebar from "../Components/Layout/Sidebar";
import Topbar from "../Components/Layout/Topbar";

import ProfileHero from "../Components/Profile/ProfileHero";
import ProfileOverview from "../Components/Profile/ProfileOverview";
import PersonalInformation from "../Components/Profile/PersonalInformation";
import AddressInformation from "../Components/Profile/AddressInformation";
import TravelPreferences from "../Components/Profile/TravelPreferences";
import AccountInformation from "../Components/Profile/AccountInformation";
import ChangePassword from "../Components/Profile/ChangePassword";

import { initialProfile } from "../data/Profile";

function Profile() {
  const [profile, setProfile] = useState(initialProfile);
  const [photo, setPhoto] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const updateProfile = (key, value) => {
    setProfile((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const updatePreference = (key, value) => {
    setProfile((previous) => {
      const currentItems = previous[key];
      const updatedItems = currentItems.includes(value)
        ? currentItems.filter((item) => item !== value)
        : [...currentItems, value];

      return {
        ...previous,
        [key]: updatedItems,
      };
    });
  };

  const handleSaveChanges = () => {
    const hasPassword = Object.values(passwordData).some(
      (value) => value.trim() !== ""
    );

    if (hasPassword) {
      if (
        !passwordData.current ||
        !passwordData.new ||
        !passwordData.confirm
      ) {
        setMessage("Please complete all password fields.");
        return;
      }

      if (passwordData.new.length < 8) {
        setMessage("New password must contain at least 8 characters.");
        return;
      }

      if (passwordData.new !== passwordData.confirm) {
        setMessage("New password and confirm password do not match.");
        return;
      }
    }

    setIsEditing(false);

    if (hasPassword) {
      setPasswordData({
        current: "",
        new: "",
        confirm: "",
      });
    }

    setMessage(
      hasPassword
        ? "Profile updated. Password change is a frontend demo and needs backend authentication."
        : "Profile information updated successfully!"
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F8F3]">
      <Sidebar />

      <main className="min-h-screen lg:ml-[260px]">
        <Topbar />

        <div className="space-y-4 px-4 pb-8 pt-4 sm:px-6 lg:px-7">
          <ProfileHero />

          <ProfileOverview
            profile={profile}
            photo={photo}
            setPhoto={setPhoto}
            isEditing={isEditing}
            setIsEditing={(value) => {
              setIsEditing(value);
              setMessage("");
            }}
          />

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="space-y-4">
              <PersonalInformation
                profile={profile}
                updateProfile={updateProfile}
                isEditing={isEditing}
              />

              <TravelPreferences
                profile={profile}
                updatePreference={updatePreference}
                isEditing={isEditing}
              />
            </div>

            <div className="space-y-4">
              <AddressInformation
                profile={profile}
                updateProfile={updateProfile}
                isEditing={isEditing}
              />

              <AccountInformation profile={profile} />

              <ChangePassword
                passwordData={passwordData}
                setPasswordData={setPasswordData}
              />
            </div>
          </div>

          {message && (
            <div
              role="status"
              className="rounded-xl border border-[#B8DCC0] bg-[#EAF6E9] px-4 py-3 text-sm font-medium text-[#176A3A]"
            >
              {message}
            </div>
          )}

          <div className="flex justify-center sm:justify-start">
            <button
              type="button"
              onClick={handleSaveChanges}
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#064B35] px-8 py-4 font-bold text-white shadow-md transition hover:bg-[#043C2A] sm:w-auto sm:min-w-[350px]"
            >
              <Save size={21} />
              Save Changes
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
