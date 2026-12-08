
export default function GuideAuthorRecommendation({ guide }) {
  const recommendation = guide?.authorRecommendation;

  if (!recommendation) return null;

  const Icon = recommendation.icon;

  return (
    <section className="bg-green-50 border border-green-100 rounded-2xl p-6 md:p-8">

      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
          {Icon && <Icon size={23} />}
        </div>

        <h3 className="text-xl font-bold text-gray-900">
          {recommendation.title}
        </h3>
      </div>

      {/* Recommendation Quote */}
      <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
        “{recommendation.quote}”
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 mt-6">
        {recommendation.authorImage ? (
          <img
            src={recommendation.authorImage}
            alt={recommendation.author}
            className="w-11 h-11 rounded-full object-cover"
          />
        ) : (
          <div className="w-11 h-11 rounded-full bg-green-700 text-white flex items-center justify-center font-bold">
            {recommendation.author?.charAt(0) || "A"}
          </div>
        )}

        <div>
          <p className="font-semibold text-gray-900">
            {recommendation.author}
          </p>

          <p className="text-xs text-gray-500">
            Travel Guide Author
          </p>
        </div>
      </div>

    </section>
  );
}
