
import {
  Plane,
  Tag,
  Bell,
  CalendarDays,
  Star,
  Clock3,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const notificationIcons = {
  plane: Plane,
  tag: Tag,
  bell: Bell,
  calendar: CalendarDays,
  star: Star,
};

function NotificationCard({ notification, onMarkRead }) {
  const Icon = notificationIcons[notification.icon] || Bell;

  return (
    <article
      className={`group flex flex-col gap-3 rounded-2xl border p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:gap-4 sm:px-5 ${
        notification.unread
          ? notification.type === "trip"
            ? "border-[#DDEBD7] bg-[#EFF7E9]"
            : "border-[#EAE8E0] bg-white"
          : "border-[#EAE8E0] bg-white"
      }`}
    >
      <div className="flex items-center gap-3 sm:contents">
        <span
          className={`h-3 w-3 shrink-0 rounded-full ${
            notification.unread
              ? notification.type === "trip"
                ? "bg-[#16834D]"
                : "bg-blue-600"
              : "bg-gray-400"
          }`}
          title={notification.unread ? "Unread" : "Read"}
        />

        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#E0F0DB] text-[#064B35] sm:h-[72px] sm:w-[72px]">
          <Icon
            size={32}
            strokeWidth={2.5}
            fill={
              notification.icon === "plane" ||
              notification.icon === "tag" ||
              notification.icon === "bell" ||
              notification.icon === "star"
                ? "currentColor"
                : "none"
            }
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-bold leading-5 text-[#152C25] sm:text-base">
            {notification.title}
          </h3>

          <p className="mt-1 text-sm leading-5 text-gray-600">
            {notification.description}
          </p>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
            <Clock3 size={15} />
            {notification.time}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
        <Link
          to={notification.actionLink}
          onClick={() => onMarkRead(notification.id)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#064B35] px-4 py-2.5 text-xs font-bold text-[#064B35] transition hover:bg-[#064B35] hover:text-white sm:min-w-[145px] sm:text-sm"
        >
          {notification.actionLabel}
          <ChevronRight size={18} />
        </Link>

        {notification.unread && (
          <button
            type="button"
            onClick={() => onMarkRead(notification.id)}
            title="Mark as read"
            aria-label="Mark notification as read"
            className="rounded-full p-2 text-gray-400 transition hover:bg-[#DDEBD7] hover:text-[#064B35]"
          >
            <Bell size={17} />
          </button>
        )}
      </div>
    </article>
  );
}

export default NotificationCard;
