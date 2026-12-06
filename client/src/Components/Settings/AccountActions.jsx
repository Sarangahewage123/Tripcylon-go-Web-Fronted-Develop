
import { useState } from "react";
import {
  Send,
  Trash2,
  LogOut,
  ChevronRight,
  X,
  AlertTriangle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function AccountActions() {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(null);

  const handleConfirm = () => {
    if (dialog === "delete") {
      setDialog(null);
      alert("Account deletion requires backend integration.");
      return;
    }

    if (dialog === "logout") {
      setDialog(null);
      navigate("/login");
    }
  };

  return (
    <>
      <section className="rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <Send size={25} className="text-[#064B35]" />

          <div>
            <h3 className="font-bold text-[#142B25]">
              Account Actions
            </h3>
            <p className="text-xs text-gray-500">
              Manage your account further.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setDialog("delete")}
            className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-3 text-left transition hover:border-red-200 hover:bg-red-50"
          >
            <Trash2 size={23} className="shrink-0 text-red-600" />

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-gray-800">
                Delete Account
              </span>
              <span className="block text-xs text-gray-500">
                Permanently delete your account
              </span>
            </span>

            <ChevronRight size={21} className="text-red-600" />
          </button>

          <button
            type="button"
            onClick={() => setDialog("logout")}
            className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-3 text-left transition hover:border-gray-400 hover:bg-gray-50"
          >
            <LogOut size={23} className="shrink-0 text-gray-600" />

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-gray-800">
                Log Out from All Devices
              </span>
              <span className="block text-xs text-gray-500">
                Sign out from all devices
              </span>
            </span>

            <ChevronRight size={21} className="text-gray-500" />
          </button>
        </div>
      </section>

      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={23}
                  className={dialog === "delete" ? "text-red-600" : "text-[#064B35]"}
                />
                <h3 className="font-bold text-gray-900">
                  {dialog === "delete" ? "Delete Account?" : "Log Out?"}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setDialog(null)}
                aria-label="Close dialog"
                className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-gray-600">
              {dialog === "delete"
                ? "Are you sure you want to delete your account? This action requires backend processing and cannot be completed from this demo."
                : "Are you sure you want to sign out? You will be redirected to the login page."}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDialog(null)}
                className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold text-white ${
                  dialog === "delete"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-[#064B35] hover:bg-[#043C2A]"
                }`}
              >
                {dialog === "delete" ? "Continue" : "Log Out"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AccountActions;
