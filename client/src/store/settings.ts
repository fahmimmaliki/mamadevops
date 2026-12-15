import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeType = 'light' | 'dark' | 'debian' | 'arch' | 'mama' | 'hyprland';

export type SettingsState = {
  weatherWidgetEnabled: boolean;
  systemMonitorEnabled: boolean;
  desktopBackground: string;
  theme: ThemeType;
};

const SETTINGS_KEY = "app-settings";

const getInitialSettings = (): SettingsState => {
  if (typeof window === "undefined") {
    return {
      weatherWidgetEnabled: true,
      systemMonitorEnabled: true,
      desktopBackground: "/images/desktop-bg/mamadevops-bg.jpeg",
      theme: "debian",
    };
  }

  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Ensure theme property exists for backward compatibility
      return {
        weatherWidgetEnabled: parsed.weatherWidgetEnabled ?? true,
        systemMonitorEnabled: parsed.systemMonitorEnabled ?? true,
        desktopBackground: parsed.desktopBackground ?? "/images/desktop-bg/mamadevops-bg.jpeg",
        theme: (parsed.theme ?? "debian") as ThemeType,
      };
    }
  } catch (error) {
    console.warn("Failed to load settings from localStorage:", error);
  }

  return {
    weatherWidgetEnabled: true,
    systemMonitorEnabled: true,
    desktopBackground: "/images/desktop-bg/mamadevops-bg.jpeg",
    theme: "debian" as ThemeType,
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
export type SetDesktopBackgroundAction = PayloadAction<string>;
export type SetThemeAction = PayloadAction<ThemeType>;

type Action = {
  setWeatherWidgetEnabled: (state: SettingsState, action: SetWeatherWidgetEnabledAction) => void;
  setSystemMonitorEnabled: (state: SettingsState, action: SetSystemMonitorEnabledAction) => void;
  setDesktopBackground: (state: SettingsState, action: SetDesktopBackgroundAction) => void;
  setTheme: (state: SettingsState, action: SetThemeAction) => void;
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
    setDesktopBackground: (state: SettingsState, action: SetDesktopBackgroundAction) => {
      state.desktopBackground = action.payload;
      saveSettingsToStorage(state);
    },
    setTheme: (state: SettingsState, action: SetThemeAction) => {
      state.theme = action.payload;
      saveSettingsToStorage(state);
    },
  },
});

export const { setWeatherWidgetEnabled, setSystemMonitorEnabled, setDesktopBackground, setTheme } = settingsSlice.actions;

export default settingsSlice.reducer;