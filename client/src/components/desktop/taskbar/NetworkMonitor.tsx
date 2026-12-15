import { Box, Flex, Text, Badge } from "@chakra-ui/react";

interface NetworkMonitorProps {
  online: boolean;
  requests: number;
  latency?: number;
}

export function NetworkMonitor({ online, requests, latency }: NetworkMonitorProps) {
  return (
    <Box p={3} borderRadius="md" bg="background" minW={{ base: "100%", md: "200px" }}>
      <Flex justify="space-between" align="center" mb={2}>
        <Text fontSize="sm" fontWeight="medium" color="textSecondary">
          Network
        </Text>
        <Badge colorScheme={online ? "green" : "red"} variant="subtle">
          {online ? "Online" : "Offline"}
        </Badge>
      </Flex>
      <Flex justify="space-between" fontSize="xs" color="textSecondary">
        <Text>Requests: {requests}</Text>
        {latency && <Text>Latency: {latency}ms</Text>}
      </Flex>
    </Box>
  );
}