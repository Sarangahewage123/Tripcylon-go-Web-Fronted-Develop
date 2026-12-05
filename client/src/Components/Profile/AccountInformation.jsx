
import { ShieldCheck, CheckCircle } from "lucide-react";

function AccountInformation({ profile }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#E5E8DF] bg-gradient-to-r from-white to-[#EAF4E7] p-5 shadow-sm">
      <div className="relative z-10">
        <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-[#102D24]">
          <ShieldCheck size={25} className="fill-[#064B35] text-white" />
          Account Information
        </h3>

        <div className="divide-y divide-gray-200">
          <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[40%_60%] sm:items-center">
            <span className="text-sm text-gray-500">Member Since</span>
            <span className="text-sm font-semibold text-gray-800">
              {profile.memberSince}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[40%_60%] sm:items-center">
            <span className="text-sm text-gray-500">Account Status</span>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#DDF2DC] px-3 py-1 text-sm font-semibold text-[#176A3A]">
              <CheckCircle size={17} className="fill-[#16834D] text-white" />
              {profile.accountStatus}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AccountInformation;
