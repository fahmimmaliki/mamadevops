import { Box, Flex, Text } from "@chakra-ui/react";
import { SystemMonitorBase } from "./SystemMonitorBase";

interface RAMMonitorProps {
  used: number;
  total: number;
  usage: number;
}

export function RAMMonitor({ used, total, usage }: RAMMonitorProps) {
  const formatMemory = (mb: number) => {
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(1)} GB`;
    }
    return `${Math.round(mb)} MB`;
  };

  return (
    <Box>
      <SystemMonitorBase
        label="RAM"
        value={usage}
        unit="%"
        colorScheme="blue"
      />
      <Flex justify="space-between" mt={1}>
        <Text fontSize="xs" color="textSecondary">
          {formatMemory(used)} used
        </Text>
        <Text fontSize="xs" color="textSecondary">
          {formatMemory(total)} total
        </Text>
      </Flex>
    </Box>
  );
}