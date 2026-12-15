import { Flex } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import height from "@/lib/height";
import zIndex from "@/lib/zIndex";
import { RootState } from "@/store";
import { TaskbarState } from "@/store/taskbar";
import { SettingsState } from "@/store/settings";
import { useWeatherDataWithLocationAndAutoUpdate } from "@/lib/useWeatherAutoUpdate";
import { WeatherCurrent } from "./WeatherCurrent";
import { WeatherForecast } from "./WeatherForecast";
import { WeatherSettings } from "./WeatherSettings";

export function TaskbarWeatherWidget() {
  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );
  const weatherWidgetEnabled = useSelector<RootState, SettingsState["weatherWidgetEnabled"]>(
    (state) => state.settings.weatherWidgetEnabled
  );

  // Use auto-update hook with location detection and 15-minute interval
  const weatherData = useWeatherDataWithLocationAndAutoUpdate({
    enabled: weatherWidgetEnabled,
    interval: 15 * 60 * 1000, // 15 minutes in milliseconds
  });

  // Don't render if weather widget is disabled
  if (!weatherWidgetEnabled) {
    return null;
  }

  return (
    <Flex
      color="debian.500"
      pos="absolute"
      top={taskbarMenu === "WeatherWidget" ? height.taskbar : "-100vh"}
      right={0}
      left={{ base: 0, md: "auto" }}
      zIndex={zIndex.timeWidget}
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
      mx={{ base: 2, md: 0 }}
    >
      <WeatherCurrent weatherData={weatherData} />
      <WeatherForecast weatherData={weatherData} />
      <WeatherSettings />
    </Flex>
  );
}