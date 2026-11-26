
import ForgotPasswordHero from "../Components/AuthPage/ForgotPasswordHero";
import ForgotPasswordForm from "../Components/AuthPage/ForgotPasswordForm";

function ForgotPassword() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F8F5E9]">

      <div className="flex min-h-screen w-full flex-col lg:flex-row">

        {/* Left Hero Section */}
        <div className="relative min-h-[550px] w-full lg:min-h-screen lg:w-[54%] lg:flex-none">
          <ForgotPasswordHero />
        </div>

        {/* Right Form Section */}
        <div className="relative w-full lg:w-[46%] lg:flex-none">
          <ForgotPasswordForm />
        </div>

      </div>

    </main>
  );
}

export default ForgotPassword;
