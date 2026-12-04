import { toast } from "sonner";
import type { ActivityChange } from "./activity";

const ENABLED_KEY = "our-universe:device-notifications";
const ICON = `${import.meta.env.BASE_URL}icons/icon-192.png`;
const BASE = import.meta.env.BASE_URL;

export type DeviceNotificationState = "unsupported" | "default" | "granted" | "denied";

export function deviceNotificationState(): DeviceNotificationState {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  return Notification.permission;
}

/** Whether this device asked to be told about updates. */
export function deviceNotificationsEnabled() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(ENABLED_KEY) === "on";
}

export async function enableDeviceNotifications(): Promise<DeviceNotificationState> {
  if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
  let permission = Notification.permission;
  if (permission === "default") {
    try {
      permission = await Notification.requestPermission();
    } catch {
      permission = "denied";
    }
  }
  if (permission === "granted") window.localStorage.setItem(ENABLED_KEY, "on");
  else window.localStorage.removeItem(ENABLED_KEY);
  return permission;
}

export function disableDeviceNotifications() {
  if (typeof window !== "undefined") window.localStorage.removeItem(ENABLED_KEY);
}

export function appUrl(href: string) {
  if (typeof window === "undefined") return href;
  const path = href.replace(/^\/+/, "");
  return new URL(`${BASE}${path}`, window.location.origin).href;
}

/**
 * A real notification on the device, shown through the service worker when it
 * is available. Works while the app is open or sitting in the background.
 */
export async function showDeviceNotification(title: string, body: string, href: string) {
  if (deviceNotificationState() !== "granted" || !deviceNotificationsEnabled()) return false;

  const options: NotificationOptions = {
    body,
    icon: ICON,
    badge: ICON,
    tag: "our-universe-update",
    data: { url: appUrl(href) },
  };

  try {
    // The service worker must be active to show a notice on Android; on desktop
    // the plain Notification API is enough when it isn't ready yet.
    const registration =
      "serviceWorker" in navigator
        ? await Promise.race([
            navigator.serviceWorker.ready,
            new Promise<undefined>((resolve) => window.setTimeout(() => resolve(undefined), 1500)),
          ])
        : undefined;

    if (registration?.showNotification) {
      await registration.showNotification(title, options);
      return true;
    }
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

/**
 * Announces the partner's edits: a device notification, plus a toast when the
 * app is on screen so the change is never silent.
 */
export function announcePartnerChanges(partnerName: string, changes: ActivityChange[]) {
  if (!changes.length) return;
  const first = changes[0];
  const what = changes.length === 1 ? first.label : `${first.label} and ${changes.length - 1} more`;
  const title = `${partnerName} updated ${what}`;

  void showDeviceNotification(title, "Open our little universe to see it.", first.href);

  if (typeof document !== "undefined" && document.visibilityState === "visible") {
    toast(title, { description: "Tap the bell or open that room to see the change." });
  }
}

export function sendTestNotification() {
  void showDeviceNotification(
    "Notifications are on",
    "This is how it will look when your person updates something.",
    "/",
  );
}
