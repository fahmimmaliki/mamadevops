import { VStack, HStack, Text, Button, Divider } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { WeatherState, setWeatherUnits } from "@/store/weather";

export function WeatherSettings() {
  const dispatch = useDispatch();
  const units = useSelector<RootState, WeatherState["units"]>(
    (state) => state.weather.units
  );

  const handleUnitToggle = () => {
    const newUnits = units === 'metric' ? 'imperial' : 'metric';
    dispatch(setWeatherUnits(newUnits));
  };

  return (
    <VStack spacing={3} p={4} align="stretch">
      <Divider />

      <VStack spacing={2} align="stretch">
        <Text fontSize="md" fontWeight="semibold" color="text">
          Settings
        </Text>

        <HStack justify="space-between" align="center">
          <Text fontSize="sm" color="textSecondary">
            Temperature Units
          </Text>

          <Button
            size="sm"
            variant="outline"
            colorScheme="blue"
            onClick={handleUnitToggle}
            minW="80px"
            aria-label={`Toggle temperature units to ${units === 'metric' ? 'Fahrenheit' : 'Celsius'}`}
          >
            {units === 'metric' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
          </Button>
        </HStack>

        <Text fontSize="xs" color="textSecondary" textAlign="center">
          Click to toggle between Celsius and Fahrenheit
        </Text>
      </VStack>
    </VStack>
  );
}