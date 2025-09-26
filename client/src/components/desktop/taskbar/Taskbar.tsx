import { Flex } from "@chakra-ui/react";
import { Suspense, lazy } from "react";
import { TaskbarAppMenu } from "@/components/desktop/taskbar/TaskbarAppMenu";
import { TaskbarAppMenuButton } from "@/components/desktop/taskbar/TaskbarAppMenuButton";
import { TaskbarAppSimpleClock } from "@/components/desktop/taskbar/TaskbarAppSimpleClock";
import { TaskbarTimeWidget } from "@/components/desktop/taskbar/TaskbarTimeWidget";
import { TaskbarWeatherIcon } from "@/components/desktop/taskbar/TaskbarWeatherIcon";
import { TaskbarWifiIcon } from "@/components/desktop/taskbar/TaskbarWifiIcon";
import { TaskbarSystemIcon } from "@/components/desktop/taskbar/TaskbarSystemIcon";
import { TaskbarSystemWidget } from "@/components/desktop/taskbar/TaskbarSystemWidget";
import height from "@/lib/height";
import zIndex from "@/lib/zIndex";

// Lazy load heavy components
const TaskbarWeatherWidget = lazy(() => import("@/components/desktop/taskbar/TaskbarWeatherWidget").then(module => ({ default: module.TaskbarWeatherWidget })));

export function Taskbar() {
  return (
    <>
      <Flex
        h={{ base: "40px", md: height.taskbar }}
        w="100%"
        bgColor="primary"
        color="text"
        borderBottom="1px solid"
        borderColor="border"
        zIndex={zIndex.taskbar}
        pos="relative"
        px={{ base: 2, md: 0 }}
        overflowX={{ base: "auto", md: "visible" }}
        className="taskbar"
      >
        <TaskbarAppMenuButton />
        <TaskbarWifiIcon />
        <TaskbarWeatherIcon />
        <TaskbarSystemIcon />
        <TaskbarAppSimpleClock />
      </Flex>
      <TaskbarAppMenu />
      <TaskbarTimeWidget />
      <Suspense fallback={null}>
        <TaskbarWeatherWidget />
      </Suspense>
      <TaskbarSystemWidget />
    </>
  );
}
