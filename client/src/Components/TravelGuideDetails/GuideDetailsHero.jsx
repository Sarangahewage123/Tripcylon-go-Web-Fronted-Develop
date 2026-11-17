
import { useState } from "react";
import {
  BookOpen,
  CalendarDays,
  Clock,
  MessageCircle,
  Link2,
  X,
  UserRound,
  Check,
} from "lucide-react";

export default function GuideDetailsHero({ guide }) {
  const [copied, setCopied] = useState(false);

  if (!guide?.hero) return null;

  const guideHero = guide.hero;

  const currentUrl = window.location.href;

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      currentUrl
    )}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(
      guideHero.title + " " + guideHero.highlight + " " + currentUrl
    )}`,
    x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
      currentUrl
    )}&text=${encodeURIComponent(
      guideHero.title + " " + guideHero.highlight
    )}`,
  };

  const handleShare = (platform) => {
    const selectedShareUrl = shareUrls[platform];

    if (selectedShareUrl) {
      window.open(
        selectedShareUrl,
        "_blank",
        "noopener,noreferrer,width=600,height=500"
      );
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy link:", error);
    }
  };

  return (
    <section
      className="relative min-h-[520px] md:min-h-[600px] flex items-end bg-cover bg-center"
      style={{
        backgroundImage: `url(${guideHero.image})`,
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-20">
        <div className="max-w-4xl">

          {/* Category */}
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-300/40 text-green-200 text-sm font-semibold mb-6">
            <BookOpen size={16} />
            {guideHero.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {guideHero.title}{" "}
            <span className="text-green-400">
              {guideHero.highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-200 text-base md:text-lg max-w-3xl leading-relaxed mb-8">
            {guideHero.description}
          </p>

          {/* Author and Article Information */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-200 mb-8">

            <div className="flex items-center gap-2">
              {guideHero.authorImage ? (
                <img
                  src={guideHero.authorImage}
                  alt={guideHero.author}
                  className="w-9 h-9 rounded-full object-cover"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <UserRound size={18} />
                </div>
              )}

              <span className="font-medium">
                {guideHero.author}
              </span>
            </div>

            <span className="flex items-center gap-2">
              <CalendarDays size={16} />
              {guideHero.date}
            </span>

            <span className="flex items-center gap-2">
              <Clock size={16} />
              {guideHero.readTime}
            </span>
          </div>

          {/* Social Sharing */}
          <div className="flex flex-wrap items-center gap-3">

            <span className="text-sm text-gray-200 font-medium mr-1">
              Share:
            </span>

            {/* Facebook */}
            <button
              type="button"
              onClick={() => handleShare("facebook")}
              aria-label="Share on Facebook"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-blue-600 text-white flex items-center justify-center transition"
            >
              <span className="font-bold text-lg">f</span>
            </button>

            {/* WhatsApp */}
            <button
              type="button"
              onClick={() => handleShare("whatsapp")}
              aria-label="Share on WhatsApp"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-green-600 text-white flex items-center justify-center transition"
            >
              <MessageCircle size={18} />
            </button>

            {/* X */}
            <button
              type="button"
              onClick={() => handleShare("x")}
              aria-label="Share on X"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-black text-white flex items-center justify-center transition"
            >
              <X size={18} />
            </button>

            {/* Copy Link */}
            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Copy link"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-green-600 text-white flex items-center justify-center transition"
            >
              {copied ? (
                <Check size={18} />
              ) : (
                <Link2 size={18} />
              )}
            </button>

            {copied && (
              <span className="text-green-300 text-sm font-medium">
                Link copied!
              </span>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
