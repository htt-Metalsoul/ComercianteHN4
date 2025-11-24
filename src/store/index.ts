
import { configureStore } from "@reduxjs/toolkit";
import userReducer from './userSlice';
import progressReducer from './progressSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    progress: progressReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        warnAfter: 100,
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;