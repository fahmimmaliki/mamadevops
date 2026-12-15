import { Divider, Flex, Image, Text } from "@chakra-ui/react";
import { useCallback } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import type { RootState } from "@/store";
import { setFocusedDesktopApp } from "@/store/desktop";
import { type TaskbarState, setTaskbarMenu } from "@/store/taskbar";

export function TaskbarAppMenuButton() {
  const dispatch = useDispatch();
  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );

  const handleClick = useCallback(() => {
    dispatch(setFocusedDesktopApp("DesktopMainView"));

    if (taskbarMenu === "AppMenu") {
      dispatch(setTaskbarMenu());
    } else {
      dispatch(setTaskbarMenu("AppMenu"));
    }
  }, [dispatch, taskbarMenu]);

  return (
    <>
      <Flex
        alignItems="center"
        cursor="pointer"
        _hover={{ bgColor: "secondary" }}
        justifyContent="space-between"
        onClick={handleClick}
        bgColor={taskbarMenu === "AppMenu" ? "secondary" : "primary"}
        role="button"
        tabIndex={0}
        aria-label="Applications menu"
        aria-expanded={taskbarMenu === "AppMenu"}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        <Image
          src="/icons/app-other.png"
          w="2.18rem"
          h="1.55rem"
          pr={2}
          alt=""
        />
        <Text fontSize="15px" mr={2} userSelect="none">
          Applications
        </Text>
      </Flex>
      <Divider orientation="vertical" mr={1} />
    </>
  );
}
