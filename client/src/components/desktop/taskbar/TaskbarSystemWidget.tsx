import { Flex, VStack, Text, Divider } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import height from "@/lib/height";
import zIndex from "@/lib/zIndex";
import { RootState } from "@/store";
import { TaskbarState } from "@/store/taskbar";
import { SettingsState } from "@/store/settings";
import { useSystemMonitor } from "@/lib/system";
import { CPUMonitor } from "./CPUMonitor";
import { RAMMonitor } from "./RAMMonitor";
import { NetworkMonitor } from "./NetworkMonitor";

export function TaskbarSystemWidget() {
  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );

  const systemMonitorEnabled = useSelector<RootState, SettingsState["systemMonitorEnabled"]>(
    (state) => state.settings.systemMonitorEnabled
  );

  const { metrics, isMonitoring, error } = useSystemMonitor();

  if (!isMonitoring || !metrics || !systemMonitorEnabled) {
    return null;
  }

  return (
    <Flex
      pos="absolute"
      top={taskbarMenu === "SystemWidget" ? height.taskbar : "-100vh"}
      right={0}
      left={{ base: 0, md: "auto" }}
      zIndex={zIndex.timeWidget + 1}
      flexDir="column"
      bgColor="white"
      userSelect="none"
      borderRadius="md"
      boxShadow="lg"
      border="1px solid"
      borderColor="gray.200"
      maxH="80vh"
      overflowY="auto"
      minW={{ base: "100vw", md: "320px" }}
      maxW={{ base: "100vw", md: "400px" }}
      p={4}
      mx={{ base: 2, md: 0 }}
    >
      <Text fontSize="lg" fontWeight="bold" mb={3} color="debian.500">
        System Monitor
      </Text>

      <VStack spacing={3} align="stretch">
        <CPUMonitor usage={metrics.cpu.usage} cores={metrics.cpu.cores} />
        <Divider />
        <RAMMonitor
          used={metrics.ram.used}
          total={metrics.ram.total}
          usage={metrics.ram.usage}
        />
        <Divider />
        <NetworkMonitor
          online={metrics.network.online}
          requests={metrics.network.requests}
          latency={metrics.network.latency}
        />
      </VStack>

      {error && (
        <Text fontSize="sm" color="red.500" mt={3}>
          Error: {error}
        </Text>
      )}
    </Flex>
  );
}