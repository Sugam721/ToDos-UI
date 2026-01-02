import { createSlice } from "@reduxjs/toolkit";
import { getData, setData } from "../Local/localStorage";

const blogSlice = createSlice({
  name: "blogSlice",
  initialState: { posts: getData() },
  reducers: {
    addPost: (state, action) => {
      state.posts.push(action.payload);
      setData(state.posts);
    },

    editPost: (state, action) => {
      const updatePost = action.payload;
      state.posts = state.posts.map((post) =>
        post.id === updatePost.id ? updatePost : post
      );
      setData(state.posts);
    },
    deletePost: (state, action) => {
      const id = action.payload;
      state.posts = state.posts.filter((post) => post.id !== id);
      setData(state.posts);
    },
  },
});
export const { addPost, deletePost, editPost } = blogSlice.actions;
export default blogSlice;
