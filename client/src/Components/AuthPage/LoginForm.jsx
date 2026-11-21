
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  LogIn,
  Plane,
} from "lucide-react";
import { loginContent } from "../../data/Auth";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Frontend demo only. Connect this to your backend login API later.
    setSuccess("Login form validated successfully. Backend authentication is not connected yet.");
  };

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F8F5E9] px-5 py-16 sm:px-8 lg:w-[49%] lg:px-10">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#D9E2C8]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-[#E6D4A5]/30 blur-3xl" />

      {/* Tagline */}
      <p className="absolute right-7 top-7 hidden text-right font-serif text-2xl font-bold italic leading-tight text-[#0B4935] sm:block">
        Travel More,
        <br />
        Live Better
      </p>

      <div className="relative z-10 w-full max-w-[510px] pt-6">
        {/* Plane Icon */}
        <div className="absolute left-1/2 top-0 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#F8F5E9] bg-[#06442F] text-white shadow-lg">
          <Plane size={38} fill="white" />
        </div>

        {/* Login Card */}
        <div className="rounded-[28px] border border-white/80 bg-white/85 px-6 pb-8 pt-16 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-md sm:px-10 sm:pb-10">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold text-[#0B4935] sm:text-3xl">
              {loginContent.title}
            </h2>
            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              {loginContent.description}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="relative">
              <Mail
                size={21}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0B4935]"
              />
              <input
                type="email"
                placeholder={loginContent.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="h-16 w-full rounded-2xl border border-gray-300 bg-transparent pl-14 pr-4 text-base text-gray-800 outline-none transition focus:border-[#0B4935] focus:ring-2 focus:ring-[#0B4935]/10"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <LockKeyhole
                size={21}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0B4935]"
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder={loginContent.passwordPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="h-16 w-full rounded-2xl border border-gray-300 bg-transparent pl-14 pr-14 text-base text-gray-800 outline-none transition focus:border-[#0B4935] focus:ring-2 focus:ring-[#0B4935]/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 transition hover:text-[#0B4935]"
              >
                {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
              </button>
            </div>

            {/* Remember Me / Forgot Password */}
            <div className="flex flex-wrap items-center justify-between gap-3 py-2">
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-5 w-5 accent-[#0B4935]"
                />
                {loginContent.rememberMe}
              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-bold text-[#0B6846] transition hover:text-[#D49B3E]"
              >
                {loginContent.forgotPassword}
              </Link>
            </div>

            {/* Feedback */}
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
                {success}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#06442F] to-[#0B5039] text-lg font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <LogIn size={25} />
              {loginContent.loginButton}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-300" />
            <span className="whitespace-nowrap text-sm text-gray-600">
              {loginContent.continueWith}
            </span>
            <div className="h-px flex-1 bg-gray-300" />
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={() => setError("Google authentication is not connected yet.")}
            className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-[#52746B] bg-white text-base font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <span className="text-2xl font-extrabold text-[#4285F4]">G</span>
            {loginContent.googleButton}
          </button>

          {/* Register Link */}
          <p className="mt-7 text-center text-sm text-gray-600 sm:text-base">
            {loginContent.noAccount}{" "}
            <Link
              to="/register"
              className="ml-1 inline-flex items-center gap-1 font-bold text-[#0B6846] transition hover:text-[#D49B3E]"
            >
              {loginContent.createAccount}
              <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default LoginForm;
