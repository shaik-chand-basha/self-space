import { createSlice } from "@reduxjs/toolkit";
import type { SettingsState } from "./settings.types";

const initialState: SettingsState = {};

export const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {},
});

// export const {  } = settingsSlice.actions;

export default settingsSlice.reducer;
