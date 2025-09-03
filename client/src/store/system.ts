import { createSlice } from "@reduxjs/toolkit";
import { MonitorConfig } from "@/lib/system";

export type SystemState = {
  config: MonitorConfig;
};

export type UpdateSystemConfigAction = {
  type: string;
  payload: Partial<MonitorConfig>;
};

type Action = {
  updateSystemConfig: (state: SystemState, action: UpdateSystemConfigAction) => void;
};

const systemSlice = createSlice<SystemState, Action, "system">({
  name: "system",
  initialState: {
    config: {
      updateInterval: 1000,
      enabled: true,
      cpuEnabled: true,
      ramEnabled: true,
      networkEnabled: true,
    },
  },
  reducers: {
    updateSystemConfig: (state: SystemState, action: UpdateSystemConfigAction) => {
      state.config = { ...state.config, ...action.payload };
    },
  },
});

export const { updateSystemConfig } = systemSlice.actions;

export default systemSlice.reducer;