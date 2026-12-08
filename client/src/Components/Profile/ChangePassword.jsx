
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";

function ChangePassword({ passwordData, setPasswordData }) {
  const [visible, setVisible] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const fields = [
    { key: "current", label: "Current Password" },
    { key: "new", label: "New Password" },
    { key: "confirm", label: "Confirm Password" },
  ];

  return (
    <section className="rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <LockKeyhole size={24} className="fill-[#064B35] text-white" />
        <div>
          <h3 className="font-bold text-[#102D24]">Change Password</h3>
          <p className="text-xs text-gray-500">
            Keep your account secure. Update your password regularly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {fields.map((field) => (
          <div key={field.key} className="relative">
            <input
              type={visible[field.key] ? "text" : "password"}
              value={passwordData[field.key]}
              onChange={(e) =>
                setPasswordData((previous) => ({
                  ...previous,
                  [field.key]: e.target.value,
                }))
              }
              placeholder={field.label}
              autoComplete="new-password"
              className="w-full rounded-xl border border-gray-200 bg-[#FCFCFA] px-3 py-3 pr-11 text-sm outline-none transition focus:border-[#16834D] focus:ring-2 focus:ring-[#16834D]/10"
            />

            <button
              type="button"
              onClick={() =>
                setVisible((previous) => ({
                  ...previous,
                  [field.key]: !previous[field.key],
                }))
              }
              aria-label={`Toggle ${field.label} visibility`}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#064B35]"
            >
              {visible[field.key] ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        ))}
      </div>

      <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={15} className="text-[#16834D]" />
        Use at least 8 characters for your new password.
      </p>
    </section>
  );
}

export default ChangePassword;
