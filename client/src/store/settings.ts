import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SettingsState = {
  weatherWidgetEnabled: boolean;
  systemMonitorEnabled: boolean;
};

const SETTINGS_KEY = "app-settings";

const getInitialSettings = (): SettingsState => {
  if (typeof window === "undefined") {
    return {
      weatherWidgetEnabled: true,
      systemMonitorEnabled: true,
    };
  }

  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return { ...JSON.parse(stored) };
    }
  } catch (error) {
    console.warn("Failed to load settings from localStorage:", error);
  }

  return {
    weatherWidgetEnabled: true,
    systemMonitorEnabled: true,
  };
};

const saveSettingsToStorage = (settings: SettingsState) => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      console.warn("Failed to save settings to localStorage:", error);
    }
  }
};

export type SetWeatherWidgetEnabledAction = PayloadAction<boolean>;
export type SetSystemMonitorEnabledAction = PayloadAction<boolean>;

type Action = {
  setWeatherWidgetEnabled: (state: SettingsState, action: SetWeatherWidgetEnabledAction) => void;
  setSystemMonitorEnabled: (state: SettingsState, action: SetSystemMonitorEnabledAction) => void;
};

const settingsSlice = createSlice<SettingsState, Action, "settings">({
  name: "settings",
  initialState: getInitialSettings(),
  reducers: {
    setWeatherWidgetEnabled: (state: SettingsState, action: SetWeatherWidgetEnabledAction) => {
      state.weatherWidgetEnabled = action.payload;
      saveSettingsToStorage(state);
    },
    setSystemMonitorEnabled: (state: SettingsState, action: SetSystemMonitorEnabledAction) => {
      state.systemMonitorEnabled = action.payload;
      saveSettingsToStorage(state);
    },
  },
});

export const { setWeatherWidgetEnabled, setSystemMonitorEnabled } = settingsSlice.actions;

export default settingsSlice.reducer;