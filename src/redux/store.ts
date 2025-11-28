import { configureStore } from "@reduxjs/toolkit";
import filterReducer from "./slices/filterSlice";
import genreReducer from "./slices/genreSlice";
import { movieApi } from "./services/movieApi.service";

export const store = configureStore({
  reducer: {
    filters: filterReducer,
    genre: genreReducer,
    [movieApi.reducerPath]: movieApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(movieApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
