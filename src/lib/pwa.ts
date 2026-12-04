import { useEffect, useState } from "react";

const BASE = import.meta.env.BASE_URL;

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * The editor preview runs the dev server and rebuilds on every change, so a
 * caching worker there can serve stale modules and leave a blank page.
 */
function isPreviewHost() {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.includes("live-preview") ||
    host.includes(".preview.enter.pro")
  );
}

/**
 * Registers the service worker that makes the app installable and able to open
 * without a connection. On the preview it does the opposite: any worker left
 * behind by an earlier visit is removed so the page always loads fresh code.
 */
export function registerServiceWorker() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

  if (import.meta.env.DEV || isPreviewHost()) {
    void navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
      .then(() => caches.keys())
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith("our-universe")).map((key) => caches.delete(key))))
      .catch(() => undefined);
    return;
  }

  const register = () => {
    navigator.serviceWorker.register(`${BASE}sw.js`, { scope: BASE }).catch(() => {
      // Installing is a bonus: the app keeps working without the worker.
    });
  };

  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, { once: true });
}

export function isStandalone() {
  if (typeof window === "undefined") return false;
  const media = (query: string) => window.matchMedia?.(query).matches ?? false;
  return (
    media("(display-mode: standalone)") ||
    media("(display-mode: minimal-ui)") ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** Which device the person is on, to show the right "add to home screen" step. */
export function installHint() {
  const nav = typeof navigator === "undefined" ? null : navigator;
  const ua = nav?.userAgent ?? "";
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && (nav?.maxTouchPoints ?? 0) > 1);
  const isMac = /Macintosh|Mac OS X/i.test(ua);
  const isSafari = /Safari/i.test(ua) && !/Chrome|Chromium|Edg|OPR/i.test(ua);

  if (isIOS) return "Tap Share, then “Add to Home Screen”.";
  if (isAndroid) return "Open the browser menu, then “Install app” or “Add to Home screen”.";
  if (isMac && isSafari) return "In Safari, choose File → “Add to Dock”.";
  if (isMac) return "Use the install icon in the address bar, or the browser menu → “Install Our Little Universe”.";
  return "Use the install icon in the address bar, or your browser menu → “Install app”.";
}

/**
 * Captures the browser's install prompt. Chrome, Edge and Android expose one;
 * Safari installs through its own menu, where the hint applies instead.
 */
export function useInstallPrompt() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(isStandalone);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setPromptEvent(null);
      setInstalled(true);
    };
    const media = window.matchMedia?.("(display-mode: standalone)");
    const onDisplayChange = () => setInstalled(isStandalone());

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    media?.addEventListener?.("change", onDisplayChange);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      media?.removeEventListener?.("change", onDisplayChange);
    };
  }, []);

  const install = async () => {
    if (!promptEvent) return false;
    const event = promptEvent;
    setPromptEvent(null);
    await event.prompt();
    const choice = await event.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    return choice.outcome === "accepted";
  };

  return { canInstall: Boolean(promptEvent), installed, install, hint: installHint() };
}
