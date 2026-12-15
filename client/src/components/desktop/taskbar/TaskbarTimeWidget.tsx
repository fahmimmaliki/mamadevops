import { Flex, Text } from "@chakra-ui/react";
import { format } from "date-fns";
import parseISO from "date-fns/parseISO";
import Calendar from "react-calendar";
import { useSelector } from "react-redux";
import height from "@/lib/height";
import zIndex from "@/lib/zIndex";
import { RootState } from "@/store";
import { TaskbarState } from "@/store/taskbar";

export function TaskbarTimeWidget() {
  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );
  const isOpen = taskbarMenu === "TimeWidget";

  // Only follow the clock while open; otherwise the hidden calendar re-rendered every second
  const currentTime = useSelector<RootState, string | null>((state) =>
    isOpen ? state.desktop.currentTime : null
  );

  return (
    <Flex
      color="primary"
      pos="absolute"
      top={isOpen ? height.taskbar : "-100vh"}
      right={0}
      zIndex={zIndex.timeWidget}
      flexDir="column"
      bgColor="surface"
      userSelect="none"
      className="time-widget"
    >
      {currentTime && (
        <>
          <Flex>
            <Flex flexDir="column" p="0 1rem">
              <Text fontSize="4rem" mb="-10px" mt="-5px">
                {format(parseISO(currentTime), "HH:mm:ss")}
              </Text>
              <Text
                fontSize="1rem"
                display="flex"
                alignItems="center"
                mb={4}
                pl="5px"
              >
                {format(parseISO(currentTime), "cccc, d LLLL yyyy")}
              </Text>
            </Flex>
          </Flex>
          <Calendar value={parseISO(currentTime)} />
        </>
      )}
    </Flex>
  );
}
