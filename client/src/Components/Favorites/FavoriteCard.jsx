
import { Eye, Heart, MapPin, MapPinned, Star } from "lucide-react";
import { Link } from "react-router-dom";

function FavoriteCard({ item, onRemove }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative h-[155px] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = "/images/sigiriya-1.jpg";
          }}
        />

        {item.popular && (
          <span className="absolute left-3 top-3 rounded-full bg-[#087A4B] px-3 py-1 text-xs font-bold text-white">
            Popular <span className="text-yellow-300">★</span>
          </span>
        )}

        <button
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name} from favorites`}
          title="Remove from favorites"
          className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 text-red-500 shadow transition hover:scale-110 hover:bg-red-500 hover:text-white"
        >
          <Heart size={23} fill="currentColor" />
        </button>
      </div>

      <div className="p-3">
        <h3 className="flex items-center gap-2 truncate font-bold text-gray-900">
          <MapPin size={18} className="shrink-0 fill-[#064B35] text-[#064B35]" />
          {item.name}
        </h3>

        <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
          <MapPinned size={15} />
          <span className="truncate">{item.location}</span>
        </p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="flex items-center gap-1 text-sm text-gray-700">
            <Star size={18} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{item.rating}</span>
            <span className="text-xs text-gray-500">({item.reviews} reviews)</span>
          </p>

          <Link
            to={item.link}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#064B35] px-3 py-2 text-xs font-semibold text-[#064B35] transition hover:bg-[#064B35] hover:text-white"
          >
            <Eye size={16} />
            View
          </Link>
        </div>
      </div>
    </article>
  );
}

export default FavoriteCard;
