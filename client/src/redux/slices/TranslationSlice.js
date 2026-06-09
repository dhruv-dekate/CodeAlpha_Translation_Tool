import { createSlice } from "@reduxjs/toolkit";

const Translation = createSlice({
  name: "Translation",
  initialState: {
    inputText: "",
    outputText: "",
    language: "hi",
    loading: false,
    error: null,
  },
  reducers: {
    setInputText: (state, action) => {
      state.inputText = action.payload;
    },
    setOutputText: (state, action) => {
      state.outputText = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    ClearText: (state) => {
      state.inputText = "";
      state.outputText = "";
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setInputText,
  setOutputText,
  setLanguage,
  ClearText,
  setLoading,
  setError,
} = Translation.actions;

export default Translation.reducer;
