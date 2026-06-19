import { configureStore } from "@reduxjs/toolkit";

// import userReducer from "./slices/userSlice";


import caseFilterReducer  from "./slices/caseFilterSlice";

export const store = configureStore({
  reducer: {
    user: () => null, // Placeholder reducer, replace with actual userReducer when available
 
caseFilter:
        caseFilterReducer,
},
});

export type RootState =
  ReturnType<typeof store.getState>;

export type AppDispatch =
  typeof store.dispatch;