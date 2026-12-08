
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LockKeyhole,
  Eye,
  EyeOff,
  RefreshCw,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Password strength conditions
  const passwordCriteria = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const strengthScore = passwordCriteria.filter(Boolean).length;

  const getStrength = () => {
    if (!password) return { label: "Not entered", color: "bg-gray-200" };
    if (strengthScore <= 2) return { label: "Weak", color: "bg-red-500" };
    if (strengthScore === 3) return { label: "Fair", color: "bg-orange-500" };
    if (strengthScore === 4) return { label: "Good", color: "bg-green-500" };

    return { label: "Strong", color: "bg-green-600" };
  };

  const strength = getStrength();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!password || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!passwordCriteria.every(Boolean)) {
      setError(
        "Include uppercase, lowercase, number and special character."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    // Frontend demo only.
    // Connect the reset password API here later.
    setSuccess(true);
  };

  return (
    <section className="flex min-h-[650px] w-full items-center justify-center bg-[#F8F5E9] px-5 py-16 sm:px-8 lg:min-h-screen lg:px-10">

      <div className="w-full max-w-[580px]">

        {/* Top Heading */}
        <div className="mb-8 flex items-center justify-between">

          <span className="text-sm font-semibold tracking-wide text-[#07543B]">
            ACCOUNT SECURITY
          </span>

          <span className="font-serif text-xl font-bold italic text-[#07543B] sm:text-2xl">
            Travel More,
            <br />
            Live Better
          </span>

        </div>

        {/* Form Card */}
        <div className="relative rounded-[28px] border border-white bg-white/90 px-5 pb-9 pt-16 shadow-[0_15px_45px_rgba(0,0,0,0.12)] sm:px-9 sm:pb-11 sm:pt-20">

          {/* Lock Icon */}
          <div className="absolute -top-12 left-1/2 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#F8F5E9] bg-[#06442F] shadow-lg">

            <LockKeyhole
              size={42}
              strokeWidth={1.8}
              className="text-white"
            />

            <div className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#F4C56A]">
              <RefreshCw
                size={21}
                className="text-white"
              />
            </div>

          </div>

          {/* Heading */}
          <div className="mb-7 text-center">

            <h2 className="text-2xl font-extrabold text-[#06442F] sm:text-3xl">
              Create New Password
            </h2>

            <p className="mt-3 text-base text-gray-600 sm:text-lg">
              Enter your new password below.
            </p>

          </div>

          {success ? (

            /* Success State */
            <div className="rounded-2xl border border-green-200 bg-green-50 px-5 py-8 text-center">

              <CheckCircle
                size={48}
                className="mx-auto mb-4 text-[#087A4B]"
              />

              <h3 className="text-xl font-bold text-[#06442F]">
                Password Reset Successful!
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Your new password is ready in this frontend demo.
                Connect the backend to securely update your account password.
              </p>

              <Link
                to="/login"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#06442F] px-7 font-bold text-white transition hover:bg-[#07543B]"
              >
                Go to Login
                <ArrowLeft size={18} className="rotate-180" />
              </Link>

            </div>

          ) : (

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* New Password */}
              <div>

                <label
                  htmlFor="new-password"
                  className="sr-only"
                >
                  New Password
                </label>

                <div className="flex h-[64px] items-center gap-3 rounded-2xl border border-gray-300 px-5 transition focus-within:border-[#07543B] focus-within:ring-2 focus-within:ring-[#07543B]/10">

                  <LockKeyhole
                    size={22}
                    className="shrink-0 text-[#06442F]"
                  />

                  <input
                    id="new-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="New Password"
                    autoComplete="new-password"
                    className="h-full w-full bg-transparent text-base font-medium text-gray-700 outline-none placeholder:text-gray-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="shrink-0 text-gray-500 transition hover:text-[#06442F]"
                  >
                    {showPassword ? (
                      <EyeOff size={22} />
                    ) : (
                      <Eye size={22} />
                    )}
                  </button>

                </div>

                {/* Password Strength */}
                <div className="mt-3">

                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <div
                        key={bar}
                        className={`h-2 flex-1 rounded-full ${
                          strengthScore >= bar
                            ? strength.color
                            : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-2 text-sm font-semibold text-gray-600">
                    Password Strength:{" "}
                    <span
                      className={
                        strengthScore <= 2
                          ? "text-red-600"
                          : strengthScore === 3
                          ? "text-orange-600"
                          : "text-green-700"
                      }
                    >
                      {strength.label}
                    </span>
                  </p>

                </div>

              </div>

              {/* Confirm New Password */}
              <div>

                <label
                  htmlFor="confirm-password"
                  className="sr-only"
                >
                  Confirm New Password
                </label>

                <div className="flex h-[64px] items-center gap-3 rounded-2xl border border-gray-300 px-5 transition focus-within:border-[#07543B] focus-within:ring-2 focus-within:ring-[#07543B]/10">

                  <LockKeyhole
                    size={22}
                    className="shrink-0 text-[#06442F]"
                  />

                  <input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Confirm New Password"
                    autoComplete="new-password"
                    className="h-full w-full bg-transparent text-base font-medium text-gray-700 outline-none placeholder:text-gray-400"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="shrink-0 text-gray-500 transition hover:text-[#06442F]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={22} />
                    ) : (
                      <Eye size={22} />
                    )}
                  </button>

                </div>

              </div>

              {/* Password Error */}
              {error && (
                <p className="text-sm font-medium leading-relaxed text-red-600">
                  {error}
                </p>
              )}

              {/* Reset Password Button */}
              <button
                type="submit"
                className="flex h-[65px] w-full items-center justify-center gap-3 rounded-2xl bg-[#06442F] px-5 text-base font-bold text-white shadow-md transition hover:bg-[#07543B] hover:shadow-lg sm:text-lg"
              >
                <RefreshCw size={22} />
                Reset Password
              </button>

            </form>
          )}

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">

            <div className="h-px flex-1 bg-gray-300" />

            <span className="font-semibold text-gray-500">
              or
            </span>

            <div className="h-px flex-1 bg-gray-300" />

          </div>

          {/* Back to Login */}
          <Link
            to="/login"
            className="flex h-[60px] w-full items-center justify-center gap-3 rounded-2xl border border-[#07543B] text-base font-bold text-[#06442F] transition hover:bg-[#06442F] hover:text-white"
          >
            <ArrowLeft size={22} />
            Back to Login
          </Link>

        </div>
      </div>
    </section>
  );
}

export default ResetPasswordForm;
