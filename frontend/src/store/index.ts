import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { privateBaseApi, publicBaseApi } from "./apis";
import settings from "./features/settings/settings.slice";

export const store = configureStore({
  reducer: {
    settings: settings,
    [publicBaseApi.reducerPath]: publicBaseApi.reducer,
    [privateBaseApi.reducerPath]: privateBaseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }).concat(publicBaseApi.middleware, privateBaseApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
