import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FiltersState {
  genre: string;
  year: string;
  rating: string;
}

const initialState: FiltersState = {
  genre: "",
  year: "",
  rating: "",
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setGenre(state, action: PayloadAction<string>) {
      state.genre = action.payload;
    },
    setYear(state, action: PayloadAction<string>) {
      state.year = action.payload;
    },
    setRating(state, action: PayloadAction<string>) {
      state.rating = action.payload;
    },
    setFilters(state, action: PayloadAction<FiltersState>) {
      return action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setGenre, setYear, setRating, setFilters, resetFilters } =
  filterSlice.actions;

export default filterSlice.reducer;
