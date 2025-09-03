import { VStack, Text, Switch, FormControl, FormLabel, Divider, Box } from "@chakra-ui/react";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppLayout } from "@/components/desktop/apps/layout/AppLayout";
import { RootState } from "@/store";
import { setWeatherWidgetEnabled, setSystemMonitorEnabled } from "@/store/settings";
import { setActiveDesktopApp } from "@/store/desktop";
import type { App } from "@/lib/apps/apps";

export function AppSettings() {
  const dispatch = useDispatch();
  const { weatherWidgetEnabled, systemMonitorEnabled } = useSelector(
    (state: RootState) => state.settings
  );

  const setActiveDesktopAppAction = useCallback(
    (app: App) => dispatch(setActiveDesktopApp(app)),
    [dispatch]
  );

  const handleWeatherToggle = (enabled: boolean) => {
    dispatch(setWeatherWidgetEnabled(enabled));
  };

  const handleSystemMonitorToggle = (enabled: boolean) => {
    dispatch(setSystemMonitorEnabled(enabled));
  };

  const onClose = useCallback(
    () => setActiveDesktopAppAction("DesktopMainView"),
    [setActiveDesktopAppAction]
  );

  return (
    <AppLayout title="Settings" onClose={onClose}>
      <VStack spacing={6} align="stretch" p={6}>
        <Text fontSize="xl" fontWeight="bold" color="debian.500">
          Widget Settings
        </Text>

        <Text fontSize="sm" color="gray.600" mb={4}>
          Configure which widgets appear in the taskbar
        </Text>

        <Divider />

        <FormControl display="flex" alignItems="center" justifyContent="space-between">
          <FormLabel htmlFor="weather-widget" mb="0" fontSize="md" fontWeight="medium">
            Weather Widget
          </FormLabel>
          <Switch
            id="weather-widget"
            colorScheme="blue"
            isChecked={weatherWidgetEnabled}
            onChange={(e) => handleWeatherToggle(e.target.checked)}
          />
        </FormControl>

        <Text fontSize="sm" color="gray.500" ml={4}>
          Show weather information and forecast in the taskbar
        </Text>

        <Divider />

        <FormControl display="flex" alignItems="center" justifyContent="space-between">
          <FormLabel htmlFor="system-monitor" mb="0" fontSize="md" fontWeight="medium">
            System Monitor
          </FormLabel>
          <Switch
            id="system-monitor"
            colorScheme="blue"
            isChecked={systemMonitorEnabled}
            onChange={(e) => handleSystemMonitorToggle(e.target.checked)}
          />
        </FormControl>

        <Text fontSize="sm" color="gray.500" ml={4}>
          Show CPU, RAM, and network usage in the taskbar
        </Text>

        <Divider />

        <Box mt={4}>
          <Text fontSize="sm" color="gray.400">
            Settings are automatically saved and will persist across browser sessions.
          </Text>
        </Box>
      </VStack>
    </AppLayout>
  );
}