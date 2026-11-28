
import OtpVerificationHero from "../Components/AuthPage/OtpVerificationHero";
import OtpVerificationForm from "../Components/AuthPage/OtpVerificationForm";

function OtpVerification() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F8F5E9]">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">

        {/* Left Hero */}
        <div className="relative min-h-[550px] w-full lg:min-h-screen lg:w-[54%] lg:flex-none">
          <OtpVerificationHero />
        </div>

        {/* Right Form */}
        <div className="relative w-full lg:w-[46%] lg:flex-none">
          <OtpVerificationForm />
        </div>

      </div>
    </main>
  );
}

export default OtpVerification;
