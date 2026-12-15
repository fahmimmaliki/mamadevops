import { Flex, VStack, Text, Divider, Spinner, Center } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { lazy, Suspense } from "react";
import height from "@/lib/height";
import zIndex from "@/lib/zIndex";
import { RootState } from "@/store";
import { TaskbarState } from "@/store/taskbar";
import { SettingsState } from "@/store/settings";
import { useSystemMonitor } from "@/lib/system";

// Lazy load system monitor components
const CPUMonitor = lazy(() => import("./CPUMonitor").then(module => ({ default: module.CPUMonitor })));
const RAMMonitor = lazy(() => import("./RAMMonitor").then(module => ({ default: module.RAMMonitor })));
const NetworkMonitor = lazy(() => import("./NetworkMonitor").then(module => ({ default: module.NetworkMonitor })));

export function TaskbarSystemWidget() {
  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );

  const systemMonitorEnabled = useSelector<RootState, SettingsState["systemMonitorEnabled"]>(
    (state) => state.settings.systemMonitorEnabled
  );

  const { metrics, isMonitoring, isLoading, error } = useSystemMonitor();

  if (!isMonitoring || !systemMonitorEnabled) {
    return null;
  }

  if (isLoading) {
    return (
      <Center
        pos="absolute"
        top={taskbarMenu === "SystemWidget" ? height.taskbar : "-100vh"}
        right={0}
        left={{ base: 0, md: "auto" }}
        zIndex={zIndex.timeWidget + 1}
        flexDir="column"
        bgColor="surface"
        userSelect="none"
        borderRadius="md"
        boxShadow="lg"
        border="1px solid"
        borderColor="border"
        minW={{ base: "100vw", md: "320px" }}
        maxW={{ base: "100vw", md: "400px" }}
        p={4}
        mx={{ base: 2, md: 0 }}
        h="200px"
      >
        <Spinner size="lg" color="text" />
        <Text mt={2} color="textSecondary">Loading system monitor...</Text>
      </Center>
    );
  }

  return (
    <Flex
      pos="absolute"
      top={taskbarMenu === "SystemWidget" ? height.taskbar : "-100vh"}
      right={0}
      left={{ base: 0, md: "auto" }}
      zIndex={zIndex.timeWidget + 1}
      flexDir="column"
      bgColor="surface"
      userSelect="none"
      borderRadius="md"
      boxShadow="lg"
      border="1px solid"
      borderColor="border"
      maxH="80vh"
      overflowY="auto"
      minW={{ base: "100vw", md: "320px" }}
      maxW={{ base: "100vw", md: "400px" }}
      p={4}
      mx={{ base: 2, md: 0 }}
    >
      <Text fontSize="lg" fontWeight="bold" mb={3} color="text">
        System Monitor
      </Text>

      <VStack spacing={3} align="stretch">
        <Suspense fallback={<Text fontSize="sm" color="textSecondary">Loading CPU monitor...</Text>}>
          <CPUMonitor usage={metrics.cpu.usage} cores={metrics.cpu.cores} />
        </Suspense>
        <Divider />
        <Suspense fallback={<Text fontSize="sm" color="textSecondary">Loading RAM monitor...</Text>}>
          <RAMMonitor
            used={metrics.ram.used}
            total={metrics.ram.total}
            usage={metrics.ram.usage}
          />
        </Suspense>
        <Divider />
        <Suspense fallback={<Text fontSize="sm" color="textSecondary">Loading Network monitor...</Text>}>
          <NetworkMonitor
            online={metrics.network.online}
            requests={metrics.network.requests}
            latency={metrics.network.latency}
          />
        </Suspense>
      </VStack>

      {error && (
        <Text fontSize="sm" color="error" mt={3}>
          Error: {error}
        </Text>
      )}
    </Flex>
  );
}