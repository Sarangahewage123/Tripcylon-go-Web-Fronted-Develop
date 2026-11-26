
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Send,
  ArrowLeft,
  Plane,
  CheckCircle,
} from "lucide-react";

function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Frontend demo only.
    // Connect the password recovery API here later.
    setSuccess(true);
  };

  return (
    <section className="flex min-h-[600px] w-full items-center justify-center bg-[#F8F5E9] px-5 py-16 sm:px-10 lg:min-h-screen lg:px-12">

      <div className="w-full max-w-[540px]">

        {/* Top Heading */}
        <div className="mb-8 flex items-center justify-between">

          <span className="text-sm font-semibold tracking-wide text-[#07543B]">
            ACCOUNT RECOVERY
          </span>

          <span className="font-serif text-xl font-bold italic text-[#07543B] sm:text-2xl">
            Travel More,
            <br />
            Live Better
          </span>

        </div>

        {/* Form Card */}
        <div className="relative rounded-[28px] border border-white bg-white/90 px-6 pb-9 pt-16 shadow-[0_15px_45px_rgba(0,0,0,0.12)] sm:px-10 sm:pb-12 sm:pt-20">

          {/* Email Icon */}
          <div className="absolute -top-12 left-1/2 flex h-24 w-24 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#F8F5E9] bg-[#06442F] shadow-lg">

            <Mail
              size={43}
              strokeWidth={1.8}
              className="text-white"
            />

            <Plane
              size={24}
              className="absolute bottom-2 right-1 text-[#F4C56A]"
              fill="#F4C56A"
            />

          </div>

          {/* Heading */}
          <div className="mb-8 text-center">

            <h2 className="text-2xl font-extrabold text-[#06442F] sm:text-3xl">
              Forgot Your Password?
            </h2>

            <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-gray-600 sm:text-lg">
              Enter your email address and we’ll send
              you a verification code.
            </p>

          </div>

          {/* Success Message */}
          {success ? (

            <div className="rounded-2xl border border-green-200 bg-green-50 px-5 py-7 text-center">

              <CheckCircle
                size={45}
                className="mx-auto mb-4 text-[#087A4B]"
              />

              <h3 className="text-xl font-bold text-[#06442F]">
                Request Submitted!
              </h3>

              <p className="mt-3 break-words text-sm leading-relaxed text-gray-600">
                Your email address is ready for verification.
                Connect the backend to send the actual verification code.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSuccess(false);
                  setEmail("");
                }}
                className="mt-5 text-sm font-semibold text-[#07543B] underline underline-offset-4"
              >
                Try another email
              </button>

            </div>

          ) : (

            /* Email Form */
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Email Input */}
              <div>

                <label
                  htmlFor="recovery-email"
                  className="sr-only"
                >
                  Email Address
                </label>

                <div className="flex h-[68px] items-center gap-4 rounded-2xl border border-gray-300 px-5 transition focus-within:border-[#07543B] focus-within:ring-2 focus-within:ring-[#07543B]/10">

                  <Mail
                    size={23}
                    className="shrink-0 text-[#06442F]"
                  />

                  <input
                    id="recovery-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Email Address"
                    className="h-full w-full bg-transparent text-base font-medium text-gray-700 outline-none placeholder:text-gray-400"
                  />

                </div>

                {error && (
                  <p className="mt-2 text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

              </div>

              {/* Send Verification Code */}
              <button
                type="submit"
                className="flex h-[65px] w-full items-center justify-center gap-3 rounded-2xl bg-[#06442F] px-5 text-base font-bold text-white shadow-md transition hover:bg-[#07543B] hover:shadow-lg sm:text-lg"
              >
                <Send size={21} />
                Send Verification Code
              </button>

            </form>
          )}

          {/* Divider */}
          <div className="my-7 flex items-center gap-4">

            <div className="h-px flex-1 bg-gray-300" />

            <span className="font-semibold text-gray-500">
              or
            </span>

            <div className="h-px flex-1 bg-gray-300" />

          </div>

          {/* Back to Login */}
          <Link
            to="/login"
            className="flex h-[62px] w-full items-center justify-center gap-3 rounded-2xl border border-[#07543B] text-base font-bold text-[#06442F] transition hover:bg-[#06442F] hover:text-white sm:text-lg"
          >
            <ArrowLeft size={23} />
            Back to Login
          </Link>

          {/* Footer */}
          <p className="mt-7 text-center text-xs text-gray-400">
            Your journey with TripCylon Go is just one step away.
          </p>

        </div>
      </div>
    </section>
  );
}

export default ForgotPasswordForm;
