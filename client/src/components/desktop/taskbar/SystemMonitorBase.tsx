import { Box, Flex, Text, Progress } from "@chakra-ui/react";

interface SystemMonitorBaseProps {
  label: string;
  value: number;
  maxValue?: number;
  unit: string;
  colorScheme?: string;
  showPercentage?: boolean;
}

export function SystemMonitorBase({
  label,
  value,
  maxValue = 100,
  unit,
  colorScheme = "debian",
  showPercentage = true,
}: SystemMonitorBaseProps) {
  const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

  return (
    <Box p={3} borderRadius="md" bg="background" minW={{ base: "100%", md: "200px" }}>
      <Flex justify="space-between" align="center" mb={2}>
        <Text fontSize="sm" fontWeight="medium" color="textSecondary">
          {label}
        </Text>
        <Text fontSize="sm" color="textSecondary">
          {showPercentage ? `${Math.round(percentage)}%` : `${value}${unit}`}
        </Text>
      </Flex>
      <Progress
        value={percentage}
        colorScheme={colorScheme === "debian" ? "purple" : colorScheme}
        size="sm"
        borderRadius="sm"
      />
      {!showPercentage && (
        <Text fontSize="xs" color="textSecondary" mt={1}>
          {value} {unit}
        </Text>
      )}
    </Box>
  );
}