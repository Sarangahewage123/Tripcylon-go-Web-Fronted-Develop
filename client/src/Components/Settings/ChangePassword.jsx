
import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  RefreshCw,
} from "lucide-react";

function ChangePassword({ passwordData, setPasswordData, onUpdate }) {
  const [visible, setVisible] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const strength = useMemo(() => {
    const password = passwordData.new;

    if (!password) return 0;

    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  }, [passwordData.new]);

  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"];

  const fields = [
    { key: "current", label: "Current Password", placeholder: "Enter your current password" },
    { key: "new", label: "New Password", placeholder: "Enter new password" },
    { key: "confirm", label: "Confirm Password", placeholder: "Confirm new password" },
  ];

  const toggleVisibility = (key) => {
    setVisible((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  return (
    <section
      id="security-section"
      className="scroll-mt-6 rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-3">
        <LockKeyhole
          size={25}
          className="fill-[#064B35] text-white"
        />

        <div>
          <h3 className="font-bold text-[#142B25]">
            Change Password
          </h3>
          <p className="text-xs text-gray-500">
            Keep your account secure with a strong password.
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {fields.map((field) => (
          <div
            key={field.key}
            className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[130px_minmax(0,1fr)]"
          >
            <label className="text-sm font-medium text-gray-700">
              {field.label}
            </label>

            <div className="relative">
              <input
                type={visible[field.key] ? "text" : "password"}
                value={passwordData[field.key]}
                onChange={(e) =>
                  setPasswordData((previous) => ({
                    ...previous,
                    [field.key]: e.target.value,
                  }))
                }
                placeholder={field.placeholder}
                autoComplete="new-password"
                className="w-full rounded-xl border border-gray-200 bg-[#FCFCFA] px-3 py-2.5 pr-11 text-sm outline-none transition focus:border-[#16834D] focus:ring-2 focus:ring-[#16834D]/10"
              />

              <button
                type="button"
                onClick={() => toggleVisibility(field.key)}
                aria-label={`Toggle ${field.label} visibility`}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#064B35]"
              >
                {visible[field.key] ? (
                  <Eye size={19} />
                ) : (
                  <EyeOff size={19} />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold text-[#24513D]">
          Password Strength:
        </span>

        <div className="flex flex-1 gap-1">
          {[1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`h-2 flex-1 rounded-full ${
                strength >= level ? "bg-[#16834D]" : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            strength >= 4
              ? "bg-[#D9F2D1] text-green-800"
              : strength >= 2
                ? "bg-yellow-100 text-yellow-800"
                : "bg-gray-100 text-gray-600"
          }`}
        >
          {strengthLabels[strength] || "Not Set"}
        </span>
      </div>

      <button
        type="button"
        onClick={onUpdate}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#064B35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#043C2A]"
      >
        <RefreshCw size={18} />
        Update Password
      </button>
    </section>
  );
}

export default ChangePassword;
