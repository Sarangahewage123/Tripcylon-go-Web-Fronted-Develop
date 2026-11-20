
import GuideImportantNotice from "./GuideImportantNotice";

export default function GuideArticle({ guide }) {
  if (!guide?.article) return null;

  const article = guide.article;

  const renderTips = (tips, type = "success") => (
    <ul className="space-y-3">
      {tips?.map((tip, index) => (
        <li
          key={index}
          className="flex items-start gap-3 text-gray-600"
        >
          <span
            className={`font-bold ${
              type === "danger"
                ? "text-red-500"
                : "text-green-700"
            }`}
          >
            {type === "danger" ? "!" : "✓"}
          </span>

          <span className="leading-7">{tip}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <article className="w-full space-y-10">

      {/* Introduction */}
      <section id="introduction" className="scroll-mt-28">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {article.introduction.title}
        </h2>

        {article.introduction.paragraphs?.map((paragraph, index) => (
          <p
            key={index}
            className="text-gray-600 leading-8 mb-4"
          >
            {paragraph}
          </p>
        ))}

        {article.introduction.image && (
          <figure className="mt-6">
            <img
              src={article.introduction.image}
              alt={article.introduction.imageCaption || "Travel destination"}
              className="w-full h-[260px] md:h-[400px] object-cover rounded-2xl"
            />

            {article.introduction.imageCaption && (
              <figcaption className="text-sm text-gray-500 text-center mt-3">
                {article.introduction.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

      </section>

      {/* Best Time */}
      <section id="best-time" className="scroll-mt-28">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {article.bestTime.title}
        </h2>

        <p className="text-gray-600 leading-8 mb-5">
          {article.bestTime.description}
        </p>

        {article.bestTime.image && (
          <img
            src={article.bestTime.image}
            alt={article.bestTime.imageAlt || "Best time to visit"}
            className="w-full h-[250px] md:h-[350px] object-cover rounded-2xl"
          />
        )}

      </section>

      {/* Transportation */}
      <section id="transportation" className="scroll-mt-28">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {article.transportation.title}
        </h2>

        <p className="text-gray-600 leading-8 mb-5">
          {article.transportation.description}
        </p>

        {article.transportation.image && (
          <img
            src={article.transportation.image}
            alt={article.transportation.imageAlt || "Transportation"}
            className="w-full h-[250px] md:h-[350px] object-cover rounded-2xl mb-5"
          />
        )}

        {renderTips(article.transportation.tips)}

      </section>

      {/* Budget */}
      <section id="budget" className="scroll-mt-28">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {article.budget.title}
        </h2>

        <p className="text-gray-600 leading-8 mb-5">
          {article.budget.description}
        </p>

        {renderTips(article.budget.tips)}

      </section>

      {/* Essential Travel Tips */}
      <section id="travel-tips" className="scroll-mt-28">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {article.travelTips.title}
        </h2>

        {renderTips(article.travelTips.tips)}

      </section>

      {/* Important Notice */}
      <GuideImportantNotice guide={guide} />

      {/* Common Mistakes */}
      <section id="mistakes" className="scroll-mt-28">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {article.mistakes.title}
        </h2>

        {renderTips(article.mistakes.tips, "danger")}

      </section>

      {/* Final Recommendations */}
      <section id="recommendations" className="scroll-mt-28">

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {article.recommendations.title}
        </h2>

        <p className="text-gray-600 leading-8">
          {article.recommendations.description}
        </p>

      </section>

    </article>
  );
}
