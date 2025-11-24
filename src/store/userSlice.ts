// src/store/userSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UserProfile {
  name: string;
  city: string;
  emprendimientoType: string;
  hasStartedTramites: boolean;
  notifications: boolean;
}


const initialState: UserProfile = {
  name: "",
  city: "",
  emprendimientoType: "",
  hasStartedTramites: false,
  notifications: true,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      return { ...state, ...action.payload };
    },
    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
    },
    clearUserProfile: () => initialState,
   
    initializeUser: (state) => {
      if (!state) {
        return initialState;
      }
      return state;
    }
  },
});

export const { setUserProfile, toggleNotifications, clearUserProfile, initializeUser } = userSlice.actions;
export default userSlice.reducer;