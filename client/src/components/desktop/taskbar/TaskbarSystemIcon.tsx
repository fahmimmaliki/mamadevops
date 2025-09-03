import { Divider, Flex, Text } from "@chakra-ui/react";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { TaskbarState, setTaskbarMenu } from "@/store/taskbar";
import { SettingsState } from "@/store/settings";
import { useSystemMonitor } from "@/lib/system";

export function TaskbarSystemIcon() {
  const dispatch = useDispatch();

  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );

  const systemMonitorEnabled = useSelector<RootState, SettingsState["systemMonitorEnabled"]>(
    (state) => state.settings.systemMonitorEnabled
  );

  const { metrics, isMonitoring } = useSystemMonitor();

  const handleClick = useCallback(() => {
    if (taskbarMenu === "SystemWidget") {
      dispatch(setTaskbarMenu());
    } else {
      dispatch(setTaskbarMenu("SystemWidget"));
    }
  }, [dispatch, taskbarMenu]);

  const getCPUUsage = () => {
    if (!metrics || !isMonitoring) return "--%";
    return `${Math.round(metrics.cpu.usage)}%`;
  };

  // Don't render if system monitor is disabled
  if (!systemMonitorEnabled) {
    return null;
  }

  return (
    <Flex
      alignItems="center"
      pr={{ base: 2, md: 4 }}
      cursor="pointer"
      userSelect="none"
      onClick={handleClick}
      opacity={isMonitoring ? 1 : 0.6}
      aria-label="System monitor widget"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
    >
      <Divider orientation="vertical" mx={{ base: 2, md: 4 }} />
      <Flex alignItems="center" gap={1}>
        <Text fontSize={{ base: "md", md: "lg" }}>⚙️</Text>
        <Text fontSize={{ base: "xs", md: "sm" }} fontWeight="medium">
          {getCPUUsage()}
        </Text>
      </Flex>
    </Flex>
  );
}