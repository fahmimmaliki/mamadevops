import { Flex } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import height from "@/lib/height";
import zIndex from "@/lib/zIndex";
import { RootState } from "@/store";
import { TaskbarState } from "@/store/taskbar";
import { WeatherState } from "@/store/weather";
import { SettingsState } from "@/store/settings";
import { useWeatherDataWithLocationAndAutoUpdate } from "@/lib/useWeatherAutoUpdate";
import { WeatherCurrent } from "./WeatherCurrent";
import { WeatherForecast } from "./WeatherForecast";
import { WeatherSettings } from "./WeatherSettings";

export function TaskbarWeatherWidget() {
  console.log('[Weather Widget] Component rendered');
  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );
  const units = useSelector<RootState, WeatherState["units"]>(
    (state) => state.weather.units
  );
  const weatherWidgetEnabled = useSelector<RootState, SettingsState["weatherWidgetEnabled"]>(
    (state) => state.settings.weatherWidgetEnabled
  );

  console.log('[Weather Widget] Widget enabled:', weatherWidgetEnabled);
  console.log('[Weather Widget] Units:', units);

  // Use auto-update hook with location detection and 15-minute interval
  const weatherData = useWeatherDataWithLocationAndAutoUpdate({
    enabled: true,
    interval: 15 * 60 * 1000, // 15 minutes in milliseconds
  });

  console.log('[Weather Widget] Weather data state:', {
    current: !!weatherData.current,
    forecast: !!weatherData.forecast,
    loading: weatherData.loading,
    error: weatherData.error,
    locationLoading: weatherData.locationLoading,
    locationError: weatherData.locationError,
  });

  // Trigger refetch when units change
  useEffect(() => {
    console.log('[Weather Widget] Units changed, refetching:', units);
    weatherData.refetch();
  }, [units, weatherData.refetch]);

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