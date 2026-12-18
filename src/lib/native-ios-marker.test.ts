// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
import { isNativeIosApp, NATIVE_IOS_SESSION_KEY } from "./native-ios-marker";

const w = window as Window & { webkit?: unknown };
afterEach(() => {
  delete w.webkit;
  window.sessionStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("install banner: native iOS app detection", () => {
  it("normal web visit is not the native app", () => {
    expect(isNativeIosApp()).toBe(false);
  });
  it("?native=ios marks the session as the native app", () => {
    window.history.replaceState(null, "", "/?native=ios");
    expect(isNativeIosApp()).toBe(true);
    expect(window.sessionStorage.getItem(NATIVE_IOS_SESSION_KEY)).toBe("1");
  });
  it("stays native on other routes in the same session", () => {
    window.history.replaceState(null, "", "/?native=ios");
    isNativeIosApp();
    window.history.replaceState(null, "", "/directory");
    expect(isNativeIosApp()).toBe(true);
  });
  it("the app's Apple sign-in bridge alone marks the native app", () => {
    w.webkit = { messageHandlers: { appleSignIn: { postMessage: () => {} } } };
    expect(isNativeIosApp()).toBe(true);
  });
  it("other values of the marker are ignored", () => {
    window.history.replaceState(null, "", "/?native=android");
    expect(isNativeIosApp()).toBe(false);
  });
});
