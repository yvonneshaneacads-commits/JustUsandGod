import { useState } from "react";
import { BellRing, BellOff } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/kit/panel";
import { Button } from "@/components/ui/button";
import {
  deviceNotificationState,
  deviceNotificationsEnabled,
  disableDeviceNotifications,
  enableDeviceNotifications,
  sendTestNotification,
} from "@/lib/app-notifications";
import { useUniverse } from "@/store/universe";

/** Turns on real device notifications for the partner's updates. */
export function DeviceNotificationsPanel() {
  const { data } = useUniverse();
  const partner = data.people.me.name;
  const [permission, setPermission] = useState(deviceNotificationState());
  const [enabled, setEnabled] = useState(deviceNotificationsEnabled());
  // Permission can't be granted from inside the editor's preview frame.
  const embedded = typeof window !== "undefined" && window.self !== window.top;

  const turnOn = async () => {
    const result = await enableDeviceNotifications();
    setPermission(result);
    if (result === "granted") {
      setEnabled(true);
      toast("Device notifications on", {
        description: `${partner}'s updates will land here, even with the app in the background.`,
      });
      sendTestNotification();
      return;
    }
    setEnabled(false);
    if (result === "denied") {
      toast("Notifications are blocked", {
        description: "Allow notifications for this site in your browser settings, then try again.",
      });
      return;
    }
    if (result === "unsupported") {
      toast("This browser can't show notifications", {
        description: "The bell in the header still lists everything.",
      });
    }
  };

  const turnOff = () => {
    disableDeviceNotifications();
    setEnabled(false);
    toast("Device notifications off", { description: "The in-app bell still shows updates." });
  };

  return (
    <Panel title="Updates from your person" icon={<BellRing className="h-3.5 w-3.5 text-sage" aria-hidden />}>
      <p className="text-[0.66rem] leading-snug text-muted-foreground">
        Get a notification naming the room {partner} changed — the planner, a memory, a prayer. It works while
        our universe is open or waiting in the background on this device.
      </p>

      {embedded && permission !== "granted" ? (
        <div className="mt-2 space-y-1.5">
          <p className="rounded-xl bg-butter-soft/80 px-2.5 py-1.5 text-[0.58rem] leading-snug text-ink-soft">
            The preview runs inside a frame, and browsers refuse notification permission there. Open the app in
            its own tab to turn them on.
          </p>
          <Button
            size="sm"
            variant="outline"
            className="w-full"
            onClick={() => window.open(window.location.href, "_blank", "noopener")}
          >
            <BellRing className="h-3 w-3" /> Open in its own tab
          </Button>
        </div>
      ) : enabled && permission === "granted" ? (
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-sage-soft px-2.5 py-1.5">
            <span className="text-[0.64rem] font-semibold text-sage">On for this device</span>
            <button
              type="button"
              onClick={turnOff}
              className="text-[0.58rem] font-bold text-sage underline underline-offset-2"
            >
              turn off
            </button>
          </div>
          <Button size="sm" variant="outline" className="w-full" onClick={() => sendTestNotification()}>
            <BellRing className="h-3 w-3" /> Send a test notification
          </Button>
        </div>
      ) : (
        <Button size="sm" variant="outline" className="mt-2 w-full" onClick={() => void turnOn()}>
          <BellRing className="h-3 w-3" />
          {permission === "denied" ? "Blocked by the browser" : "Turn on notifications"}
        </Button>
      )}

      {permission === "denied" && (
        <p className="mt-1.5 flex items-start gap-1 text-[0.56rem] leading-snug text-muted-foreground">
          <BellOff className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />
          Allow notifications for this site in your browser settings, then reload this page.
        </p>
      )}
      <p className="mt-1.5 text-[0.56rem] leading-snug text-muted-foreground">
        Nothing is sent to a notification service: notices only appear while our little universe is running on
        this device.
      </p>
    </Panel>
  );
}
