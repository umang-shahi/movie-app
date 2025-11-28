import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GenreState {
  genre: string;
}

const initialState: GenreState = {
  genre: "",
};

export const genreSlice = createSlice({
  name: "genre",
  initialState,
  reducers: {
    setGenre: (state, action: PayloadAction<string>) => {
      state.genre = action.payload;
    },
  },
});

export const { setGenre } = genreSlice.actions;
export default genreSlice.reducer;
