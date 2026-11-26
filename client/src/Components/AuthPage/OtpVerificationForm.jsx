
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ShieldCheck,
  Clock3,
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  CheckCircle,
} from "lucide-react";

function OtpVerificationForm() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(600);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [verified, setVerified] = useState(false);

  const inputRefs = useRef([]);

  // Countdown Timer
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Format countdown
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Handle OTP input
  const handleChange = (value, index) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOtp = [...otp];
    updatedOtp[index] = digit;

    setOtp(updatedOtp);
    setError("");
    setMessage("");

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle Backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle pasted OTP
  const handlePaste = (e) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedValue) return;

    const updatedOtp = [...otp];

    pastedValue.split("").forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);
    setError("");
    setMessage("");

    const nextIndex = Math.min(pastedValue.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  // Verify OTP
  const handleVerify = (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if (timeLeft <= 0) {
      setError("Your verification code has expired. Please resend it.");
      return;
    }

    if (enteredOtp.length !== 6) {
      setError("Please enter all 6 digits of the verification code.");
      return;
    }

    // Frontend demo only.
    // Connect OTP verification API here later.
    setVerified(true);
    setError("");
    setMessage("");
  };

  // Resend OTP
  const handleResend = () => {
    setOtp(["", "", "", "", "", ""]);
    setTimeLeft(600);
    setError("");
    setVerified(false);
    setMessage(
      "Resend is ready for backend integration. No email has been sent yet."
    );

    inputRefs.current[0]?.focus();
  };

  return (
    <section className="flex min-h-[650px] w-full items-center justify-center bg-[#F8F5E9] px-5 py-16 sm:px-8 lg:min-h-screen lg:px-10">

      <div className="w-full max-w-[580px]">

        {/* Top Heading */}
        <div className="mb-8 flex items-center justify-between">

          <span className="text-sm font-semibold tracking-wide text-[#07543B]">
            ACCOUNT VERIFICATION
          </span>

          <span className="font-serif text-xl font-bold italic text-[#07543B] sm:text-2xl">
            Travel More,
            <br />
            Live Better
          </span>

        </div>

        {/* Verification Card */}
        <div className="relative rounded-[28px] border border-white bg-white/90 px-5 pb-9 pt-16 shadow-[0_15px_45px_rgba(0,0,0,0.12)] sm:px-9 sm:pb-11 sm:pt-20">

          {/* Icon */}
          <div className="absolute -top-12 left-1/2 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#F8F5E9] bg-[#06442F] shadow-lg">

            <Mail
              size={43}
              strokeWidth={1.8}
              className="text-white"
            />

            <div className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#A5C94B]">
              <ShieldCheck
                size={25}
                className="text-white"
              />
            </div>

          </div>

          {/* Heading */}
          <div className="mb-7 text-center">

            <h2 className="text-2xl font-extrabold text-[#06442F] sm:text-3xl">
              OTP Verification
            </h2>

            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-gray-600 sm:text-lg">
              We've sent a 6-digit verification code
              to your email address.
            </p>

          </div>

          {verified ? (

            /* Success State */
            <div className="rounded-2xl border border-green-200 bg-green-50 px-5 py-8 text-center">

              <CheckCircle
                size={48}
                className="mx-auto mb-4 text-[#087A4B]"
              />

              <h3 className="text-xl font-bold text-[#06442F]">
                Verification Successful!
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Your OTP has been accepted in this frontend demo.
                Connect the backend to verify the actual code.
              </p>

              <Link
                to="/reset-password"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#06442F] px-7 py-3 font-bold text-white transition hover:bg-[#07543B]"
              >
                Continue
                <ArrowRight size={19} />
              </Link>

            </div>

          ) : (

            <form onSubmit={handleVerify}>

              {/* OTP Inputs */}
              <div className="flex justify-center gap-2 sm:gap-3">

                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      inputRefs.current[index] = element;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    value={digit}
                    onChange={(e) =>
                      handleChange(e.target.value, index)
                    }
                    onKeyDown={(e) =>
                      handleKeyDown(e, index)
                    }
                    onPaste={handlePaste}
                    aria-label={`OTP digit ${index + 1}`}
                    className="h-14 w-10 rounded-xl border border-gray-300 bg-white text-center text-xl font-bold text-[#06442F] outline-none transition focus:border-[#07543B] focus:ring-2 focus:ring-[#07543B]/15 sm:h-[78px] sm:w-[68px] sm:rounded-2xl sm:text-2xl"
                  />
                ))}

              </div>

              {/* Countdown */}
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600 sm:text-base">

                <Clock3 size={21} />

                <span>
                  Code expires in
                </span>

                <span
                  className={`font-bold ${
                    timeLeft === 0
                      ? "text-red-600"
                      : "text-[#07543B]"
                  }`}
                >
                  {formatTime(timeLeft)}
                </span>

              </div>

              {/* Error Message */}
              {error && (
                <p className="mt-4 text-center text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              {/* Resend Message */}
              {message && (
                <p className="mt-4 text-center text-xs leading-relaxed text-gray-500">
                  {message}
                </p>
              )}

              {/* Verify Button */}
              <button
                type="submit"
                disabled={timeLeft === 0}
                className="mt-7 flex h-[65px] w-full items-center justify-center gap-3 rounded-2xl bg-[#06442F] px-5 text-base font-bold text-white shadow-md transition hover:bg-[#07543B] disabled:cursor-not-allowed disabled:opacity-50 sm:text-lg"
              >
                Verify Code
                <ArrowRight size={22} />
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

          {/* Resend Code */}
          {!verified && (
            <button
              type="button"
              onClick={handleResend}
              className="flex h-[62px] w-full items-center justify-center gap-3 rounded-2xl border border-[#07543B] text-base font-bold text-[#06442F] transition hover:bg-[#06442F] hover:text-white sm:text-lg"
            >
              <RefreshCw size={22} />
              Resend Code
            </button>
          )}

          {/* Back to Login */}
          <Link
            to="/login"
            className="mt-7 flex items-center justify-center gap-3 text-base font-semibold text-[#06442F] transition hover:text-[#0B8058]"
          >
            <ArrowLeft size={21} />
            Back to Login
          </Link>

        </div>
      </div>
    </section>
  );
}

export default OtpVerificationForm;
