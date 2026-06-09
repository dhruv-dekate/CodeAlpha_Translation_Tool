import TranslationReducer from "./slices/TranslationSlice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    translation: TranslationReducer,
  },
});

export default store;
