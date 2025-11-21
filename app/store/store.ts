import { configureStore } from '@reduxjs/toolkit';

// This is where slices will be added later
// For now, it's empty - that's fine!
export const store = configureStore({
  reducer: {},
});
// These types let TypeScript know what your store looks like
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
