
export default function GuideImportantNotice({ guide }) {
  const notice = guide?.importantNotice;

  if (!notice) return null;

  const NoticeIcon = notice.icon;
  const SignatureIcon = notice.signatureIcon;

  return (
    <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 md:p-6">

      {/* Notice Header */}
      <div className="flex items-start gap-3">

        <div className="w-11 h-11 shrink-0 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
          {NoticeIcon && <NoticeIcon size={23} />}
        </div>

        <div className="flex-1">

          <h3 className="text-lg font-bold text-gray-900">
            {notice.title}
          </h3>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mt-2">
            {notice.description}
          </p>

        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-amber-200 my-4" />

      {/* Travel Responsibly */}
      <div className="flex items-center justify-end gap-2 text-green-800">

        {SignatureIcon && <SignatureIcon size={18} />}

        <span className="text-sm font-semibold">
          {notice.signature}
        </span>

      </div>

    </section>
  );
}
