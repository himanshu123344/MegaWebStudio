/**
 * Web push through OneSignal. Browser-only.
 * Nothing from OneSignal is loaded until the visitor says yes and the browser permission is given.
 */
export const ONESIGNAL_APP_ID = process.env.NEXT_PUBLIC_ONESIGNAL_APP_ID?.trim() ?? "";

const SDK_SRC = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
const WORKER = "OneSignalSDKWorker.js"; // public/OneSignalSDKWorker.js
const ON_KEY = "mws_push_on";
const DISMISSED_KEY = "mws_push_dismissed";
const ASK_AGAIN_MS = 30 * 24 * 60 * 60 * 1000;

type OneSignalApi = {
  init: (options: Record<string, unknown>) => Promise<void>;
  User: { PushSubscription: { optedIn?: boolean; optIn: () => Promise<void> } };
};

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* private mode: `answered` still holds the choice until the page is reloaded */
  }
}

/** False in browsers without web push, such as an iPhone tab where the site is not added to the Home Screen. */
const supported = () => "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;

let answered = false;

/** True when the visitor may be asked: not subscribed, not blocked, and no "no" in the last 30 days. */
export function canAskForPush() {
  if (answered || !ONESIGNAL_APP_ID || !supported() || Notification.permission === "denied" || read(ON_KEY)) return false;
  return Date.now() - Number(read(DISMISSED_KEY) ?? 0) > ASK_AGAIN_MS;
}

export function dismissPush() {
  answered = true;
  write(DISMISSED_KEY, String(Date.now()));
}

let started = false;

function startOneSignal() {
  if (started) return;
  started = true;
  const w = window as unknown as { OneSignalDeferred?: ((api: OneSignalApi) => Promise<void>)[] };
  (w.OneSignalDeferred ??= []).push(async (OneSignal) => {
    try {
      await OneSignal.init({
        appId: ONESIGNAL_APP_ID,
        serviceWorkerPath: WORKER,
        allowLocalhostAsSecureOrigin: window.location.hostname === "localhost",
        // The site shows its own box, so OneSignal's prompt, bell and welcome message stay off.
        promptOptions: { slidedown: { prompts: [{ type: "push", autoPrompt: false }] } },
        notifyButton: { enable: false },
        welcomeNotification: { disable: true },
      });
      if (!OneSignal.User.PushSubscription.optedIn) await OneSignal.User.PushSubscription.optIn();
    } catch (e) {
      console.error("OneSignal could not start", e); // tried again on the next visit
    }
  });
  const script = document.createElement("script");
  script.src = SDK_SRC;
  script.defer = true;
  document.head.appendChild(script);
}

/** Call straight from a click: browsers only show the permission popup as a reply to one. */
export async function subscribeToPush() {
  answered = true;
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return dismissPush();
  write(ON_KEY, "1");
  startOneSignal();
}

/** On later visits, keep an existing subscription working. */
export function resumePush() {
  if (ONESIGNAL_APP_ID && supported() && read(ON_KEY) && Notification.permission === "granted") startOneSignal();
}

/** Marketing consent was withdrawn: end the subscription in this browser. */
export async function stopPush() {
  if (!supported() || !read(ON_KEY)) return;
  for (const reg of await navigator.serviceWorker.getRegistrations()) {
    const worker = reg.active ?? reg.waiting ?? reg.installing;
    if (!worker?.scriptURL.includes(WORKER)) continue;
    await (await reg.pushManager.getSubscription())?.unsubscribe();
    await reg.unregister();
  }
  write(ON_KEY, null);
}
