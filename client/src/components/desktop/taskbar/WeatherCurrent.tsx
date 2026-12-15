import { Flex, Text, Image, Spinner, VStack, HStack } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { WeatherState } from "@/store/weather";
import { WeatherDataState } from "@/lib/weather/types";

interface WeatherCurrentProps {
  weatherData: WeatherDataState & {
    refetch: () => Promise<void>;
    locationLoading?: boolean;
    locationError?: string | null;
  };
}

export function WeatherCurrent({ weatherData }: WeatherCurrentProps) {
  const { current, loading, error, locationLoading, locationError } = weatherData;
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
    return units === 'metric' ? '°C' : '°F';
  };

  if (loading || locationLoading) {
    return (
      <Flex p={4} justify="center" align="center">
        <Spinner size="sm" color="debian.500" />
        <Text ml={2} color="debian.500">
          {locationLoading ? "Detecting location..." : "Loading weather..."}
        </Text>
      </Flex>
    );
  }

  if (error || locationError) {
    return (
      <Flex p={4} justify="center" align="center">
        <Text color="red.500" fontSize="sm">
          {locationError || "Failed to load weather"}
        </Text>
      </Flex>
    );
  }

  if (!current) {
    return (
      <Flex p={4} justify="center" align="center">
        <Text color="gray.500" fontSize="sm">No weather data</Text>
      </Flex>
    );
  }

  return (
    <VStack spacing={2} p={4} align="stretch">
      <HStack justify="space-between" align="center">
        <VStack align="start" spacing={0}>
          <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" color="debian.500">
            {current.name}
          </Text>
          <Text fontSize="sm" color="gray.600">
            {current.weather[0].description}
          </Text>
        </VStack>
        <Image
          src={getWeatherIcon(current.weather[0].icon)}
          alt={current.weather[0].description}
          boxSize={{ base: "50px", md: "60px" }}
          objectFit="contain"
        />
      </HStack>

      <HStack justify="space-between" align="center">
        <VStack align="start" spacing={0}>
          <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="bold">
            {Math.round(convertTemperature(current.main.temp))}{getUnitSymbol()}
          </Text>
          <Text fontSize="sm" color="gray.600">
            Feels like {Math.round(convertTemperature(current.main.feels_like))}{getUnitSymbol()}
          </Text>
        </VStack>

        <VStack align="end" spacing={1}>
          <Text fontSize="sm" color="gray.600">
            H: {Math.round(convertTemperature(current.main.temp_max))}{getUnitSymbol()} L: {Math.round(convertTemperature(current.main.temp_min))}{getUnitSymbol()}
          </Text>
          <Text fontSize="sm" color="gray.600">
            Humidity: {current.main.humidity}%
          </Text>
          <Text fontSize="sm" color="gray.600">
            Wind: {units === 'imperial' ? `${Math.round(current.wind.speed * 2.237)} mph` : `${current.wind.speed} m/s`}
          </Text>
        </VStack>
      </HStack>
    </VStack>
  );
}