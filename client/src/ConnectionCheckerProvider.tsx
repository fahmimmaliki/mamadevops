import { type PropsWithChildren, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setServerReachable } from "@/store/connection";

export default function ConnectionCheckerProvider({
  children,
}: PropsWithChildren<Record<string, unknown>>) {
  const dispatch = useDispatch();

  // Browser online/offline events instead of polling the server with a
  // synchronous XHR every 5s, which froze the UI while each request ran.
  useEffect(() => {
    const update = () => dispatch(setServerReachable(navigator.onLine));
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, [dispatch]);

  return <>{children}</>;
}
