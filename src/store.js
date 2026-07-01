// store.js
import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./componants/features/taskSlice"; // ✅ أضف componants/

export const store = configureStore({
  reducer: {
    task: taskReducer,
  },
});