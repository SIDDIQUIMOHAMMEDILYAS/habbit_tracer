// src/lib/notifications.ts
export function requestNotificationPermission() {
  if ("Notification" in window) {
    Notification.requestPermission()
  }
}

export function notify(title: string, body: string) {
  if (Notification.permission === "granted") {
    new Notification(title, { body, icon: "/icons/icon-192x192.png" })
  }
}
