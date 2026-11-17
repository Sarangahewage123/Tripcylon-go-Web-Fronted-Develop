
export default function GuideQuickInfo({ guide }) {
  const quickInfo = guide?.quickInfo;

  if (!quickInfo?.items?.length) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6">

      {/* Header */}
      <div className="mb-5">
        <h3 className="text-lg font-bold text-gray-900">
          {quickInfo.title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Everything you need to know before travelling.
        </p>
      </div>

      {/* Information Items */}
      <div className="space-y-4">
        {quickInfo.items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors duration-200"
            >
              {/* Icon */}
              <div className="w-10 h-10 shrink-0 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                {Icon && <Icon size={20} />}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-800">
                  {item.title}
                </h4>

                <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Note */}
      <div className="mt-5 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500 leading-relaxed">
          Travel information may vary depending on the season and your destination.
        </p>
      </div>

    </div>
  );
}
