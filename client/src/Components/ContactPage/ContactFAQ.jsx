import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { contactFAQs } from "../../data/Contact";

export default function ContactFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="rounded-2xl border border-[#e5e8d9] bg-[#eff1e4] p-5 sm:p-6">
      <h2 className="text-xl font-bold text-[#123b36] sm:text-2xl">
        {contactFAQs.title}
      </h2>

      <p className="mt-1 text-sm text-gray-600">
        {contactFAQs.subtitle}
      </p>

      <div className="mt-5 space-y-2">
        {contactFAQs.questions.map((faq, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[#172f35] transition hover:text-emerald-800"
            >
              {faq.question}

              <ChevronDown
                size={18}
                className={`shrink-0 transition-transform ${
                  activeIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeIndex === index && (
              <div className="border-t border-gray-100 px-4 py-3 text-sm leading-6 text-gray-600">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}