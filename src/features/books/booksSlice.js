import { createSlice } from "@reduxjs/toolkit";
import bookData from "../../data/bookData";

const booksSlice = createSlice({
  name: "books",
  initialState: bookData,
  reducers: {
    addBook: (state, action) => {
      state.unshift(action.payload); // new book at top
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
