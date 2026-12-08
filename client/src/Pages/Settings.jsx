
import { useState } from "react";
import { Check, RotateCcw, Palette } from "lucide-react";

import Sidebar from "../Components/layout/Sidebar";
import Topbar from "../Components/layout/Topbar";

import SettingsHero from "../Components/Settings/SettingsHero";
import SettingsTabs from "../Components/Settings/SettingsTabs";
import ChangePassword from "../Components/Settings/ChangePassword";
import NotificationPreferences from "../Components/Settings/NotificationPreferences";
import PrivacySettings from "../Components/Settings/PrivacySettings";
import AccountActions from "../Components/Settings/AccountActions";
import AccountSummary from "../Components/Settings/AccountSummary";
import SettingsPromo from "../Components/Settings/SettingsPromo";

import { initialSettings } from "../data/Settings";

function Settings() {
  const [settings, setSettings] = useState(initialSettings);
  const [activeTab, setActiveTab] = useState("security");

  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [message, setMessage] = useState("");

  const updateNotification = (key) => {
    setSettings((previous) => ({
      ...previous,
      notifications: {
        ...previous.notifications,
        [key]: !previous.notifications[key],
      },
    }));

    setMessage("");
  };

  const updatePrivacy = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      privacy: {
        ...previous.privacy,
        [key]: value,
      },
    }));

    setMessage("");
  };

  const handleUpdatePassword = () => {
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

    setPasswordData({
      current: "",
      new: "",
      confirm: "",
    });

    setMessage(
      "Password validation successful. Actual password changes require backend integration."
    );
  };

  const handleSave = () => {
    setMessage("Your account settings have been updated successfully!");
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings to their default values?"
    );

    if (confirmed) {
      setSettings(initialSettings);
      setPasswordData({
        current: "",
        new: "",
        confirm: "",
      });
      setActiveTab("security");
      setMessage("Settings have been reset to their default values.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F3]">
      <Sidebar />

      <main className="min-h-screen lg:ml-[260px]">
        <Topbar />

        <div className="space-y-5 px-4 pb-8 pt-4 sm:px-6 lg:px-7">
          <SettingsHero />

          <SettingsTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_290px]">
            <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
              <div className="space-y-4">
                <ChangePassword
                  passwordData={passwordData}
                  setPasswordData={setPasswordData}
                  onUpdate={handleUpdatePassword}
                />

                <PrivacySettings
                  settings={settings}
                  updatePrivacy={updatePrivacy}
                />
              </div>

              <div className="space-y-4">
                <NotificationPreferences
                  settings={settings}
                  updateNotification={updateNotification}
                />

                <section
                  id="appearance-section"
                  className="scroll-mt-6 rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <Palette size={24} className="text-[#064B35]" />
                    <div>
                      <h3 className="font-bold text-[#142B25]">
                        Appearance
                      </h3>
                      <p className="text-xs text-gray-500">
                        Choose your preferred display theme.
                      </p>
                    </div>
                  </div>

                  <select
                    value={settings.appearance}
                    onChange={(e) =>
                      setSettings((previous) => ({
                        ...previous,
                        appearance: e.target.value,
                      }))
                    }
                    className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#16834D]"
                  >
                    <option value="Light">Light</option>
                    <option value="Dark">Dark</option>
                    <option value="System">System Default</option>
                  </select>
                  <p className="mt-2 text-xs text-gray-500">
                    This preference is saved as frontend demo data. It does not
                    change the application's theme yet.
                  </p>
                </section>

                <AccountActions />
              </div>
            </div>

            <aside className="space-y-4">
              <AccountSummary />
              <SettingsPromo />
            </aside>
          </div>

          {message && (
            <div
              role="status"
              className="rounded-xl border border-[#B8DCC0] bg-[#EAF6E9] px-4 py-3 text-sm font-medium text-[#176A3A]"
            >
              {message}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#064B35] px-6 py-3.5 font-bold text-white shadow-sm transition hover:bg-[#043C2A]"
            >
              <Check size={21} />
              Save Changes
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#064B35] bg-white px-6 py-3.5 font-bold text-[#064B35] transition hover:bg-[#EAF3E8]"
            >
              <RotateCcw size={20} />
              Reset Settings
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
