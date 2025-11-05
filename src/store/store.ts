"use client";
import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../features/users/usersSlice";
import columnsReducer from "../features/columns/columnsSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    columns: columnsReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
