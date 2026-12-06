
import { useMemo, useState } from "react";

import Sidebar from "../Components/Layout/Sidebar";
import Topbar from "../Components/Layout/Topbar";

import NotificationsHero from "../Components/Notifications/NotificationsHero";
import NotificationFilters from "../Components/Notifications/NotificationFilters";
import NotificationCard from "../Components/Notifications/NotificationCard";
import NotificationSummary from "../Components/Notifications/NotificationSummary";
import NotificationPromo from "../Components/Notifications/NotificationPromo";

import {
  initialNotifications,
  notificationSummary,
} from "../data/Notifications";

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("all");

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "all") return notifications;

    return notifications.filter(
      (notification) => notification.category === activeFilter
    );
  }, [notifications, activeFilter]);

  const recentActivity = [
    {
      id: 1,
      title: "Trip confirmed",
      time: "2 hours ago",
    },
    {
      id: 2,
      title: "Offer viewed",
      time: "1 day ago",
    },
    {
      id: 3,
      title: "Notification read",
      time: "2 days ago",
    },
  ];

  const handleMarkRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9F3]">
      <Sidebar />

      <main className="min-h-screen lg:ml-[260px]">
        <Topbar />

        <div className="space-y-5 px-4 pb-8 pt-4 sm:px-6 lg:px-7">
          <NotificationsHero />

          <NotificationFilters
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            unreadCount={unreadCount}
            onMarkAllRead={handleMarkAllRead}
          />

          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
            <section className="space-y-3">
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                    onMarkRead={handleMarkRead}
                  />
                ))
              ) : (
                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E5F2E0] text-[#064B35]">
                    <span className="text-3xl">✓</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-gray-800">
                    No Notifications Found
                  </h3>

                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    There are no notifications in this category right now.
                    Check back later for new updates.
                  </p>
                </div>
              )}
            </section>

            <aside className="space-y-4">
              <NotificationSummary
                unreadCount={unreadCount}
                totalCount={notificationSummary.total}
                recentActivity={recentActivity}
              />

              <NotificationPromo />
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Notifications;
