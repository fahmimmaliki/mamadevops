import { createSlice } from "@reduxjs/toolkit";

export type WeatherUnits = 'metric' | 'imperial';

export type WeatherState = {
  units: WeatherUnits;
};

export type SetWeatherUnitsAction = {
  type: string;
  payload: WeatherUnits;
};

type Action = {
  setWeatherUnits: (state: WeatherState, action: SetWeatherUnitsAction) => void;
};

const weatherSlice = createSlice<WeatherState, Action, "weather">({
  name: "weather",
  initialState: {
    units: 'metric',
  },
  reducers: {
    setWeatherUnits: (state: WeatherState, action: SetWeatherUnitsAction) => {
      state.units = action.payload;
    },
  },
});

export const { setWeatherUnits } = weatherSlice.actions;

export default weatherSlice.reducer;