import { SystemMonitorBase } from "./SystemMonitorBase";

interface CPUMonitorProps {
  usage: number;
  cores: number;
}

export function CPUMonitor({ usage, cores }: CPUMonitorProps) {
  return (
    <SystemMonitorBase
      label={`CPU (${cores} cores)`}
      value={usage}
      unit="%"
      colorScheme="red"
    />
  );
}