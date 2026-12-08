
import ResetPasswordHero from "../Components/AuthPage/ResetPasswordHero";
import ResetPasswordForm from "../Components/AuthPage/ResetPasswordForm";

function ResetPassword() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F8F5E9]">
      <div className="flex min-h-screen w-full flex-col lg:flex-row">

        {/* Left Hero Section */}
        <div className="relative min-h-[550px] w-full lg:min-h-screen lg:w-[54%] lg:flex-none">
          <ResetPasswordHero />
        </div>

        {/* Right Form Section */}
        <div className="relative w-full lg:w-[46%] lg:flex-none">
          <ResetPasswordForm />
        </div>

      </div>
    </main>
  );
}

export default ResetPassword;
