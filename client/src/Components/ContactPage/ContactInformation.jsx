import { MessageCircle } from "lucide-react";
import { contactInformation } from "../../data/Contact";

export default function ContactInformation() {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-[#123b36] sm:text-3xl">
          {contactInformation.title}
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          {contactInformation.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {contactInformation.cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="flex min-h-[105px] items-center gap-4 rounded-2xl border border-[#e9e6dc] bg-white/80 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f0e8] text-[#174b37]">
                <Icon size={27} />
              </div>

              <div>
                <h3 className="font-bold text-[#172f35]">
                  {card.title}
                </h3>

                {card.details.map((detail, detailIndex) => (
                  <p
                    key={detailIndex}
                    className="mt-1 text-sm text-gray-600"
                  >
                    {card.link ? (
                      <a
                        href={card.link}
                        className="transition hover:text-emerald-700"
                      >
                        {detail}
                      </a>
                    ) : (
                      detail
                    )}
                  </p>
                ))}
              </div>
            </div>
          );
        })}

        {/* Social Media Card */}
        <div className="flex min-h-[105px] items-center gap-4 rounded-2xl border border-[#e9e6dc] bg-white/80 p-5 shadow-sm transition hover:shadow-md">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e8f0e8] text-[#174b37]">
            <MessageCircle size={27} />
          </div>

          <div>
            <h3 className="font-bold text-[#172f35]">
              {contactInformation.socialTitle}
            </h3>

            <div className="mt-3 flex gap-2">
              {contactInformation.socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <a
                    key={index}
                    href={social.link}
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#174b37] text-white transition hover:-translate-y-1 hover:bg-amber-500 hover:text-[#173b30]"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}