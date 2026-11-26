
import SignupHero from "../Components/AuthPage/SignupHero";
import SignupForm from "../Components/AuthPage/SignupForm";

function Signup() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F8F5E9]">
      <div className="relative flex min-h-screen w-full flex-col lg:flex-row">

        {/* Left Signup Hero */}
        <div className="relative min-h-[650px] w-full lg:min-h-screen lg:w-[52%] lg:flex-none">
          <SignupHero />
        </div>

        {/* Right Signup Form */}
        <div className="relative min-h-screen w-full lg:w-[48%] lg:flex-none">
          <SignupForm />
        </div>
      </div>
    </main>
  );
}

export default Signup;
