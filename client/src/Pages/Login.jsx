
import LoginHero from "../Components/AuthPage/LoginHero";
import LoginForm from "../Components/AuthPage/LoginForm";

function Login() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#F8F5E9]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <LoginHero />
        <LoginForm />
      </div>
    </main>
  );
}

export default Login;
