import { Divider, Flex, Text, Image } from "@chakra-ui/react";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { TaskbarState, setTaskbarMenu } from "@/store/taskbar";
import { WeatherState } from "@/store/weather";
import { SettingsState } from "@/store/settings";
import { useWeatherDataWithLocation } from "@/lib/useWeatherData";

export function TaskbarWeatherIcon() {
  const dispatch = useDispatch();

  const taskbarMenu = useSelector<RootState, TaskbarState["taskbarMenu"]>(
    (state) => state.taskbar.taskbarMenu
  );

  const units = useSelector<RootState, WeatherState["units"]>(
    (state) => state.weather.units
  );

  const weatherWidgetEnabled = useSelector<RootState, SettingsState["weatherWidgetEnabled"]>(
    (state) => state.settings.weatherWidgetEnabled
  );

  const { current, loading, error } = useWeatherDataWithLocation();

  const handleClick = useCallback(() => {
    if (taskbarMenu === "WeatherWidget") {
      dispatch(setTaskbarMenu());
    } else {
      dispatch(setTaskbarMenu("WeatherWidget"));
    }
  }, [dispatch, taskbarMenu]);

  const getWeatherIcon = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const getTemperature = () => {
    if (!current || loading) return "--°";
    const temp = units === 'imperial'
      ? (current.main.temp * 9/5) + 32
      : current.main.temp;
    return `${Math.round(temp)}°`;
  };

  const getWeatherIconCode = () => {
    if (!current || loading) return "01d"; // Default sunny icon
    return current.weather[0].icon;
  };

  // Don't render if weather widget is disabled
  if (!weatherWidgetEnabled) {
    return null;
  }

  return (
    <Flex
      alignItems="center"
      pr={{ base: 2, md: 4 }}
      cursor="pointer"
      userSelect="none"
      onClick={handleClick}
      opacity={loading ? 0.6 : 1}
      aria-label="Weather widget"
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
        <Image
          src={getWeatherIcon(getWeatherIconCode())}
          alt="Weather icon"
          boxSize={{ base: "16px", md: "20px" }}
          objectFit="contain"
        />
        <Text fontSize={{ base: "xs", md: "sm" }} fontWeight="medium">
          {getTemperature()}
        </Text>
      </Flex>
    </Flex>
  );
}