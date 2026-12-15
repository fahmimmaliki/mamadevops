import { combineReducers, configureStore } from "@reduxjs/toolkit";
import connectionReducer from "./connection";
import desktopReducer from "./desktop";
import settingsReducer from "./settings";
import systemReducer from "./system";
import taskbarReducer from "./taskbar";
import weatherReducer from "./weather";

const rootReducer = combineReducers({
  connection: connectionReducer,
  desktop: desktopReducer,
  taskbar: taskbarReducer,
  weather: weatherReducer,
  system: systemReducer,
  settings: settingsReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default store;
