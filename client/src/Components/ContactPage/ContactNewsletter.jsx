import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { contactNewsletter } from "../../data/Contact";

export default function ContactNewsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubscribed(true);
    setEmail("");
  };

  return (
    <section
      className="relative flex min-h-[190px] items-center justify-center overflow-hidden rounded-2xl bg-cover bg-center p-6 text-center sm:p-8"
      style={{
        backgroundImage: `linear-gradient(rgba(5,48,35,.72), rgba(5,48,35,.72)), url(${contactNewsletter.image})`,
      }}
    >
      <div className="w-full max-w-md text-white">
        <Mail size={34} className="mx-auto text-white" />

        <h2 className="mt-2 text-2xl font-bold">
          {contactNewsletter.title}
        </h2>

        <p className="mx-auto mt-2 max-w-sm text-sm text-white/90">
          {contactNewsletter.description}
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-5 flex max-w-md flex-col gap-2 rounded-xl bg-white p-1.5 sm:flex-row sm:rounded-full"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubscribed(false);
            }}
            placeholder={contactNewsletter.placeholder}
            className="min-w-0 flex-1 rounded-full px-4 py-2 text-sm text-gray-800 outline-none"
          />

          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-sm font-bold text-[#173b30] transition hover:bg-amber-300"
          >
            {contactNewsletter.button}
            <Send size={15} />
          </button>
        </form>

        {subscribed && (
          <p role="status" className="mt-3 text-sm font-medium text-white">
            Thank you for subscribing!
          </p>
        )}
      </div>
    </section>
  );
}