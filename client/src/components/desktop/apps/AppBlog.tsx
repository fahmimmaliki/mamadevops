import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { BlogApp } from "@/components/blog";
import { AppLayout } from "@/components/desktop/apps/layout/AppLayout";
import type { App } from "@/lib/apps/apps";
import {
  setActiveDesktopApp as setActiveDesktopAppAction,
  SetActiveDesktopAppAction,
} from "@/store/desktop";

export function AppBlog() {
  const dispatch = useDispatch();
  const setActiveDesktopApp = useCallback<
    (args: App) => SetActiveDesktopAppAction
  >((payload) => dispatch(setActiveDesktopAppAction(payload)), [dispatch]);

  const onClose = () => setActiveDesktopApp("DesktopMainView");

  return (
    <AppLayout title="Blog" onClose={onClose} noPadding>
      <BlogApp onClose={onClose} />
    </AppLayout>
  );
}
