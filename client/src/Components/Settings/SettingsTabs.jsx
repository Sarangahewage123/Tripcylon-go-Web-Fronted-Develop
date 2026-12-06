
import { useNavigate } from "react-router-dom";
import {
  LockKeyhole,
  Bell,
  ShieldCheck,
  Palette,
  Headset,
} from "lucide-react";

const tabs = [
  { id: "security", label: "Account Security", icon: LockKeyhole },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: ShieldCheck },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "support", label: "Help & Support", icon: Headset },
];

function SettingsTabs({ activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const handleTabClick = (id) => {
    setActiveTab(id);

    if (id === "support") {
      navigate("/contact");
      return;
    }

    document.getElementById(`${id}-section`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;

        return (
          <button
            type="button"
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition sm:px-5 ${
              active
                ? "bg-[#064B35] text-white shadow-sm"
                : "border border-[#E8E8DF] bg-white text-gray-700 hover:border-[#064B35] hover:text-[#064B35]"
            }`}
          >
            <Icon size={19} />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default SettingsTabs;
