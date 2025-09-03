import { useDispatch, useSelector } from "react-redux";
import { lazy, Suspense } from "react";
import type { RootState } from "@/store";
import { type ModalState, setModal } from "@/store/desktop";

// Lazy load modal components
const DesktopRebootModal = lazy(() => import("@/components/desktop/DesktopRebootModal").then(module => ({ default: module.DesktopRebootModal })));
const DesktopShutdownModal = lazy(() => import("@/components/desktop/DesktopShutdownModal").then(module => ({ default: module.DesktopShutdownModal })));

export function DesktopMainViewModal() {
  const dispatch = useDispatch();
  const modal = useSelector<RootState, ModalState>(
    (state) => state.desktop.modal
  );

  switch (modal) {
    case "rebootModal":
      return (
        <Suspense fallback={null}>
          <DesktopRebootModal
            onClose={() => dispatch(setModal("noModal"))}
            isOpen={modal === "rebootModal"}
          />
        </Suspense>
      );
    case "shutdownModal":
      return (
        <Suspense fallback={null}>
          <DesktopShutdownModal
            onClose={() => dispatch(setModal("noModal"))}
            isOpen={modal === "shutdownModal"}
          />
        </Suspense>
      );
  }
}
