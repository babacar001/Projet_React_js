import { configureStore } from '@reduxjs/toolkit';
import libraryReducer from '../features/library/LibrarySlice'
import bookSliceReducer from '../features/fetchBooks/FetchBooksSlice'


export const store = configureStore({
  reducer: {
    library: libraryReducer,
    search: bookSliceReducer
  },
});
