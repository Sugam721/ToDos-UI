import { configureStore } from "@reduxjs/toolkit";
import blogSlice from "../Redux/blogSlice.js";

const store = configureStore({
  reducer: {
    blog: blogSlice.reducer,
  },
});
export default store;
