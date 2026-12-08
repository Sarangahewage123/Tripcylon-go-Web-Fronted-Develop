
import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { travelGuidesContent } from "../../data/TravelGuides";

export default function Newsletter() {
  const content = travelGuidesContent.newsletter;
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Frontend only: connect newsletter API when backend is available.
    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="py-6">
      <div
        className="relative overflow-hidden rounded-2xl bg-cover bg-center px-6 py-9 text-white sm:px-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(4,65,45,.96), rgba(4,65,45,.88)), url('https://images.unsplash.com/photo-1511497584788-876760111969?w=1400')",
        }}
      >
        <div className="relative z-10 flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="flex items-center gap-4">
            <Mail size={42} strokeWidth={1.7} />

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                {content.title}
              </h2>

              <p className="mt-1 max-w-md text-xs text-white/85 sm:text-sm">
                {content.description}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md flex-col gap-2 rounded-full bg-white p-1.5 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={content.placeholder}
              className="min-w-0 flex-1 rounded-full px-4 py-2.5 text-sm text-gray-800 outline-none"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-emerald-950 transition hover:bg-amber-300"
            >
              {content.button}
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
