import { useState } from "react";
import { Send, Plane } from "lucide-react";
import { contactFormContent } from "../../data/Contact";

export default function ContactForm() {
  const content = contactFormContent;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="relative rounded-3xl border border-[#e9eadf] bg-[#f2f3e9] p-5 shadow-sm sm:p-7">
      <Plane
        size={34}
        className="absolute right-6 top-5 rotate-12 text-[#174b37]"
      />

      <h2 className="text-2xl font-bold text-[#123b36]">
        {content.title}
      </h2>

      <p className="mt-2 text-sm text-gray-600">
        {content.subtitle}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={`${content.namePlaceholder} *`}
            required
            className="w-full rounded-xl border border-[#e8e5dc] bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={`${content.emailPlaceholder} *`}
            required
            className="w-full rounded-xl border border-[#e8e5dc] bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full rounded-xl border border-[#e8e5dc] bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
        >
          <option value="" disabled>
            {content.subjectPlaceholder} *
          </option>

          {content.subjects.map((subject, index) => (
            <option key={index} value={subject}>
              {subject}
            </option>
          ))}
        </select>

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder={`${content.messagePlaceholder} *`}
          required
          rows={4}
          className="w-full resize-none rounded-xl border border-[#e8e5dc] bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
        />

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#124b35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0c3928]"
        >
          <Send size={17} />
          {content.button}
        </button>

        {submitted && (
          <p
            role="status"
            className="rounded-lg bg-green-100 p-3 text-center text-sm font-medium text-green-800"
          >
            Thank you! Your message has been submitted in this demo.
          </p>
        )}
      </form>
    </section>
  );
}