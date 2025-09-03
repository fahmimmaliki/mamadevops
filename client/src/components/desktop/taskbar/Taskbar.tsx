import { Flex } from "@chakra-ui/react";
import { TaskbarAppMenu } from "@/components/desktop/taskbar/TaskbarAppMenu";
import { TaskbarAppMenuButton } from "@/components/desktop/taskbar/TaskbarAppMenuButton";
import { TaskbarAppSimpleClock } from "@/components/desktop/taskbar/TaskbarAppSimpleClock";
import { TaskbarTimeWidget } from "@/components/desktop/taskbar/TaskbarTimeWidget";
import { TaskbarWeatherIcon } from "@/components/desktop/taskbar/TaskbarWeatherIcon";
import { TaskbarWeatherWidget } from "@/components/desktop/taskbar/TaskbarWeatherWidget";
import { TaskbarWifiIcon } from "@/components/desktop/taskbar/TaskbarWifiIcon";
import { TaskbarSystemIcon } from "@/components/desktop/taskbar/TaskbarSystemIcon";
import { TaskbarSystemWidget } from "@/components/desktop/taskbar/TaskbarSystemWidget";
import height from "@/lib/height";
import zIndex from "@/lib/zIndex";

export function Taskbar() {
  return (
    <>
      <Flex
        h={{ base: "40px", md: height.taskbar }}
        w="100%"
        bgColor="debian.500"
        color="white"
        borderBottom="1px solid rgba(0, 0, 0, 0.1)"
        zIndex={zIndex.taskbar}
        pos="relative"
        px={{ base: 2, md: 0 }}
        overflowX={{ base: "auto", md: "visible" }}
      >
        <TaskbarAppMenuButton />
        <TaskbarWifiIcon />
        <TaskbarWeatherIcon />
        <TaskbarSystemIcon />
        <TaskbarAppSimpleClock />
      </Flex>
      <TaskbarAppMenu />
      <TaskbarTimeWidget />
      <TaskbarWeatherWidget />
      <TaskbarSystemWidget />
    </>
  );
}
