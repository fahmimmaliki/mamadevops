import { VStack, HStack, Text, Image, Divider, Spinner } from "@chakra-ui/react";
import { format } from "date-fns";
import { useSelector } from "react-redux";
import { ForecastItem, WeatherCondition, WeatherDataState } from "@/lib/weather/types";
import { RootState } from "@/store";
import { WeatherState } from "@/store/weather";

interface WeatherForecastProps {
  weatherData: WeatherDataState & {
    refetch: () => Promise<void>;
    locationLoading?: boolean;
    locationError?: string | null;
  };
}

export function WeatherForecast({ weatherData }: WeatherForecastProps) {
  const { forecast, loading, error, locationLoading, locationError } = weatherData;
  const units = useSelector<RootState, WeatherState["units"]>(
    (state) => state.weather.units
  );

  const getWeatherIcon = (iconCode: string) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const convertTemperature = (celsius: number) => {
    if (units === 'imperial') {
      return (celsius * 9/5) + 32;
    }
    return celsius;
  };

  const getUnitSymbol = () => {
    return units === 'metric' ? '°' : '°';
  };

  if (loading || locationLoading) {
    return (
      <VStack spacing={2} p={4} align="stretch">
        <Text fontSize="lg" fontWeight="semibold" color="text">
          5-Day Forecast
        </Text>
        <HStack justify="center" py={4}>
          <Spinner size="sm" color="text" />
          <Text ml={2} color="text">
            {locationLoading ? "Detecting location..." : "Loading forecast..."}
          </Text>
        </HStack>
      </VStack>
    );
  }

  if (error || locationError) {
    return (
      <VStack spacing={2} p={4} align="stretch">
        <Text fontSize="lg" fontWeight="semibold" color="text">
          5-Day Forecast
        </Text>
        <Text color="error" fontSize="sm" textAlign="center" py={2}>
          {locationError || "Failed to load forecast"}
        </Text>
      </VStack>
    );
  }

  if (!forecast || !forecast.list) {
    return (
      <VStack spacing={2} p={4} align="stretch">
        <Text fontSize="lg" fontWeight="semibold" color="text">
          5-Day Forecast
        </Text>
        <Text color="textSecondary" fontSize="sm" textAlign="center" py={2}>
          No forecast data
        </Text>
      </VStack>
    );
  }

  type DailyForecast = {
    date: string;
    day: string;
    temp_max: number;
    temp_min: number;
    weather: WeatherCondition;
    items: ForecastItem[];
  };

  // Group forecast by day and get daily data
  const dailyForecast = forecast.list.reduce((acc: DailyForecast[], item) => {
    const date = format(new Date(item.dt * 1000), 'yyyy-MM-dd');
    const existingDay = acc.find(day => day.date === date);

    if (!existingDay) {
      acc.push({
        date,
        day: format(new Date(item.dt * 1000), 'EEE'),
        temp_max: item.main.temp_max,
        temp_min: item.main.temp_min,
        weather: item.weather[0],
        items: [item]
      });
    } else {
      existingDay.temp_max = Math.max(existingDay.temp_max, item.main.temp_max);
      existingDay.temp_min = Math.min(existingDay.temp_min, item.main.temp_min);
      existingDay.items.push(item);
    }

    return acc;
  }, []).slice(0, 5); // Take first 5 days

  return (
    <VStack spacing={3} p={4} align="stretch">
      <Text fontSize="lg" fontWeight="semibold" color="text">
        5-Day Forecast
      </Text>

      <Divider />

      <VStack spacing={2} align="stretch">
        {dailyForecast.map((day, index) => (
          <HStack key={day.date} justify="space-between" align="center">
            <Text fontSize="sm" fontWeight="medium" minW="60px">
              {index === 0 ? 'Today' : day.day}
            </Text>

            <HStack spacing={2} flex={1} justify="center">
              <Image
                src={getWeatherIcon(day.weather.icon)}
                alt={day.weather.description}
                boxSize={{ base: "24px", md: "32px" }}
                objectFit="contain"
              />
              <Text fontSize="sm" color="textSecondary" textAlign="center">
                {day.weather.description}
              </Text>
            </HStack>

            <HStack spacing={1}>
              <Text fontSize="sm" fontWeight="medium">
                {Math.round(convertTemperature(day.temp_max))}{getUnitSymbol()}
              </Text>
              <Text fontSize="sm" color="textSecondary">
                {Math.round(convertTemperature(day.temp_min))}{getUnitSymbol()}
              </Text>
            </HStack>
          </HStack>
        ))}
      </VStack>
    </VStack>
  );
}