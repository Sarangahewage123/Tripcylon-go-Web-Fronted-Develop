
import { useState } from "react";
import { Heart, ThumbsUp, ThumbsDown } from "lucide-react";

const STORAGE_KEY = "tripcylon-travel-guide-favorites";

export default function GuideActions({ guideId = "sigiriya", guide }) {
  const actionsContent = guide?.actions;

  const [isSaved, setIsSaved] = useState(() => {
    try {
      const savedGuides = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      return savedGuides.includes(guideId);
    } catch (error) {
      console.error("Unable to load favorite guides:", error);
      return false;
    }
  });

  const [feedback, setFeedback] = useState("");

  // Toggle Favorite
  const handleFavorite = () => {
    try {
      const savedGuides = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      let updatedGuides;

      if (savedGuides.includes(guideId)) {
        updatedGuides = savedGuides.filter(
          (id) => id !== guideId
        );

        setIsSaved(false);
      } else {
        updatedGuides = [...savedGuides, guideId];

        setIsSaved(true);
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedGuides)
      );
    } catch (error) {
      console.error("Unable to update favorite guides:", error);
    }
  };

  if (!actionsContent) return null;

  return (
    <section className="border-y border-gray-100 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

        {/* Favorite Button */}
        <button
          type="button"
          onClick={handleFavorite}
          aria-pressed={isSaved}
          className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border font-semibold transition-all ${
            isSaved
              ? "bg-red-50 border-red-200 text-red-600"
              : "bg-white border-gray-200 text-gray-700 hover:border-red-300 hover:text-red-600"
          }`}
        >
          <Heart
            size={19}
            fill={isSaved ? "currentColor" : "none"}
          />

          {isSaved
            ? "Saved to Favorites"
            : actionsContent.saveTitle}
        </button>

        {/* Helpful Feedback */}
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-gray-700">
            {actionsContent.helpfulQuestion}
          </p>

          <div className="flex items-center gap-3">

            {/* Yes */}
            <button
              type="button"
              onClick={() => setFeedback("yes")}
              aria-pressed={feedback === "yes"}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                feedback === "yes"
                  ? "bg-green-50 border-green-300 text-green-700"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <ThumbsUp size={17} />
              {actionsContent.yesLabel}
            </button>

            {/* No */}
            <button
              type="button"
              onClick={() => setFeedback("no")}
              aria-pressed={feedback === "no"}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                feedback === "no"
                  ? "bg-red-50 border-red-300 text-red-700"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <ThumbsDown size={17} />
              {actionsContent.noLabel}
            </button>

          </div>

          {feedback && (
            <p className="text-xs text-green-700">
              Thank you for your feedback!
            </p>
          )}
        </div>

      </div>
    </section>
  );
}
