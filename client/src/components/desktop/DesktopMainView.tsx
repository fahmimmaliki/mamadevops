import { Flex } from "@chakra-ui/react";
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DesktopMainViewModal } from "@/components/desktop/DekstopMainViewModal";
import { DesktopContextMenu } from "@/components/desktop/DesktopContextMenu";
import { DesktopDragArea } from "@/components/desktop/DesktopDragArea";
import { DesktopInfoPopover } from "@/components/desktop/DesktopInfoPopover";
import type { App } from "@/lib/apps/apps";
import className from "@/lib/className";
import type { RootState } from "@/store";
import {
  SetActiveDesktopAppAction,
  SetFocusedDesktopAppAction,
  setActiveDesktopApp as setActiveDesktopAppAction,
  setFocusedDesktopApp as setFocusedDesktopAppAction,
  SetCurrentTime,
  setCurrentTime as setCurrentTimeAction,
} from "@/store/desktop";
import { TaskbarState, setTaskbarMenu } from "@/store/taskbar";

export function DesktopMainView() {
  const dispatch = useDispatch();

  const focusedApp = useSelector<RootState, App>(
    (state) => state.desktop.focusedDesktopApp
  );

  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );

  const desktopBackground = useSelector<RootState, string>(
    (state) => state.settings.desktopBackground
  );

  const [contextMenu, setContextMenu] = useState<{
    isOpen: boolean;
    position: { x: number; y: number };
  }>({
    isOpen: false,
    position: { x: 0, y: 0 },
  });

  const setFocusedDesktopApp = useCallback<
    (args: App) => SetFocusedDesktopAppAction
  >((payload) => dispatch(setFocusedDesktopAppAction(payload)), [dispatch]);

  const setActiveDesktopApp = useCallback<
    (args: App) => SetActiveDesktopAppAction
  >((payload) => dispatch(setActiveDesktopAppAction(payload)), [dispatch]);

  const setCurrentTime = useCallback<(currentTime: string) => SetCurrentTime>(
    (payload) => dispatch(setCurrentTimeAction(payload)),
    [dispatch]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toISOString());
    }, 1000);

    return () => clearInterval(interval);
  }, [setCurrentTime]);

  useEffect(() => {
    const eventHandler = (event: KeyboardEvent) => {
      if (focusedApp !== "DesktopMainView") {
        if (event.key === "Enter") {
          setActiveDesktopApp(focusedApp);
        } else if (event.key === "Escape") {
          setFocusedDesktopApp("DesktopMainView");
        }
      }
    };

    window.addEventListener("keydown", eventHandler);

    return () => window.removeEventListener("keydown", eventHandler);
  }, [focusedApp, setActiveDesktopApp, setFocusedDesktopApp]);

  const unfocusApp = useCallback(
    (e) => {
      const isFocusedOnAnyApp = focusedApp !== "DesktopMainView";

      if (isFocusedOnAnyApp) {
        const target = e.target; // e.target can be any event target
        if (target instanceof HTMLElement) {
          const isTargetNotDesktopIcon =
            (target.className || "").split(" ").includes(className.desktopIcon) === false;

          if (isTargetNotDesktopIcon) {
            setFocusedDesktopApp("DesktopMainView");
          }
        } else {
          console.warn("Event target is not an HTMLElement:", target);
        }
      }
    },
    [focusedApp, setFocusedDesktopApp]
  );

  const handleClick = useCallback(
    (e) => {
      unfocusApp(e);
      if (taskbarMenu !== undefined) {
        dispatch(setTaskbarMenu());
      }
      // Close context menu on left click
      if (contextMenu.isOpen) {
        setContextMenu({ isOpen: false, position: { x: 0, y: 0 } });
      }
    },
    [dispatch, taskbarMenu, unfocusApp, contextMenu.isOpen]
  );

  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setContextMenu({
        isOpen: true,
        position: { x: e.clientX, y: e.clientY },
      });
    },
    []
  );

  const closeContextMenu = useCallback(() => {
    setContextMenu({ isOpen: false, position: { x: 0, y: 0 } });
  }, []);

  return (
    <>
      <Flex
        flexGrow={1}
        backgroundImage={`url(${desktopBackground})`}
        backgroundRepeat="no-repeat"
        backgroundSize="cover"
        pos="relative"
        backgroundPosition="center"
        onClick={handleClick}
        onContextMenu={handleContextMenu}
      >
        <DesktopDragArea />
        <Flex alignSelf="flex-end" m={4}>
          <DesktopInfoPopover />
        </Flex>
        <DesktopMainViewModal />
      </Flex>
      <DesktopContextMenu
        isOpen={contextMenu.isOpen}
        onClose={closeContextMenu}
        position={contextMenu.position}
      />
    </>
  );
}