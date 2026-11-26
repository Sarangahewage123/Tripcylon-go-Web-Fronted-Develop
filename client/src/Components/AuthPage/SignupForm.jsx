
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  UserPlus,
} from "lucide-react";
import { signupContent } from "../../data/Auth";

function SignupForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    
    if (!formData.fullName.trim()) {
      setMessage("Please enter your full name.");
      setMessageType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (formData.password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      setMessageType("error");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      setMessageType("error");
      return;
    }

    if (!acceptedTerms) {
      setMessage("Please accept the Terms & Conditions.");
      setMessageType("error");
      return;
    }

    setMessage("Form validated successfully! Backend registration is not connected yet.");
    setMessageType("success");
  };

  const inputClass =
    "w-full rounded-2xl border border-gray-300 bg-white/70 py-3.5 pl-16 pr-12 text-gray-800 outline-none transition focus:border-[#07543B] focus:ring-2 focus:ring-[#07543B]/10 placeholder:text-gray-500";

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F8F5E9] px-5 py-12 sm:px-10 lg:px-16">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#D9A947]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-[#07543B]/10 blur-3xl" />

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-[520px] rounded-[28px] border border-white/80 bg-white/75 px-6 py-9 shadow-[0_15px_50px_rgba(0,0,0,0.10)] backdrop-blur-md sm:px-10">

        {/* Form Icon */}
        <div className="mx-auto -mt-[68px] mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-full border-4 border-[#F8F5E9] bg-[#07543B] text-white shadow-lg">
          <UserPlus size={36} strokeWidth={2.2} />
        </div>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#07543B] sm:text-4xl">
            {signupContent.title}
          </h2>

          <p className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
            {signupContent.description}
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Full Name */}
          <div className="relative">
            <UserRound
              size={22}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#07543B]"
            />

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder={signupContent.fullNamePlaceholder}
              autoComplete="name"
              className={inputClass}
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail
              size={22}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#07543B]"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={signupContent.emailPlaceholder}
              autoComplete="email"
              className={inputClass}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <LockKeyhole
              size={22}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#07543B]"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={signupContent.passwordPlaceholder}
              autoComplete="new-password"
              className={inputClass}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-[#07543B]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <LockKeyhole
              size={22}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#07543B]"
            />

            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder={signupContent.confirmPasswordPlaceholder}
              autoComplete="new-password"
              className={inputClass}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-[#07543B]"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
            >
              {showConfirmPassword ? (
                <EyeOff size={21} />
              ) : (
                <Eye size={21} />
              )}
            </button>
          </div>

          {/* Terms and Conditions */}
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-gray-700">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                setMessage("");
              }}
              className="mt-1 h-5 w-5 shrink-0 accent-[#07543B]"
            />

            <span>
              {signupContent.termsText}{" "}
              <Link
                to="/terms"
                className="font-semibold text-[#07543B] hover:underline"
              >
                {signupContent.termsLink}
              </Link>{" "}
              {signupContent.privacyText}{" "}
              <Link
                to="/privacy-policy"
                className="font-semibold text-[#07543B] hover:underline"
              >
                {signupContent.privacyLink}
              </Link>
            </span>
          </label>

          {/* Validation Message */}
          {message && (
            <div
              role="alert"
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                messageType === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {message}
            </div>
          )}

          {/* Create Account Button */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#06442F] to-[#075C40] py-4 text-base font-bold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <UserPlus size={22} />
            {signupContent.signupButton}
          </button>
        </form>

        {/* Divider */}
        <div className="my-5 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-300" />
          <span className="text-sm font-medium text-gray-600">
            {signupContent.continueWith}
          </span>
          <div className="h-px flex-1 bg-gray-300" />
        </div>

        {/* Google Signup */}
        <button
          type="button"
          onClick={() => {
            setMessage("Google signup is not connected yet.");
            setMessageType("error");
          }}
          className="flex w-full items-center justify-center gap-3 rounded-2xl border border-[#07543B]/60 bg-transparent py-3.5 font-semibold text-gray-700 transition hover:bg-[#07543B]/5"
        >
          <span className="text-xl font-extrabold text-[#4285F4]">G</span>
          {signupContent.googleButton}
        </button>

        {/* Login Link */}
        <p className="mt-6 text-center text-sm font-medium text-gray-600 sm:text-base">
          {signupContent.haveAccount}{" "}
          <Link
            to="/login"
            className="font-bold text-[#07543B] hover:underline"
          >
            {signupContent.loginText}
          </Link>
        </p>
      </div>
    </section>
  );
}

export default SignupForm;
