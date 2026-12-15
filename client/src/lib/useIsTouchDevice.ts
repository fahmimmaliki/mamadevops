import { useSyncExternalStore } from "react";

// Primary input is a finger (phones, tablets). Touchscreen laptops have a
// mouse/trackpad as primary input, so they get the desktop view.
const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(TOUCH_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(TOUCH_QUERY).matches;
// Server render and hydration assume desktop; React re-checks right after.
const getServerSnapshot = () => false;

export default function useIsTouchDevice() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
