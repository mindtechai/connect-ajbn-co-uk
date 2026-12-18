// Tells whether the site is running inside the AJBN iPhone/iPad app, so web-only UI
// (such as the install banner) can stay hidden there. Browser-only: call from effects or client render.
import { isInsideNativeWrapper } from "@/lib/native-apple-signin";

export const NATIVE_IOS_SESSION_KEY = "ajbnNativeIos";

/** Remembers a `?native=ios` launch for the rest of the session, then reports the native app. */
export function isNativeIosApp(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (new URLSearchParams(window.location.search).get("native") === "ios") {
      window.sessionStorage.setItem(NATIVE_IOS_SESSION_KEY, "1");
      return true;
    }
    if (window.sessionStorage.getItem(NATIVE_IOS_SESSION_KEY) === "1") return true;
  } catch {
    // Storage can be unavailable; the URL marker above and the native bridge below still apply.
    if (/[?&]native=ios(&|$)/.test(window.location.search)) return true;
  }
  return isInsideNativeWrapper();
}
