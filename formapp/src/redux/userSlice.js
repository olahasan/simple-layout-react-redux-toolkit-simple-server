import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
// import { addUser } from './api';
// import { addUser } from './userSlice';

export const addUser = createAsyncThunk("users/add", async (user) => {
  const response = await axios.post("http://localhost:5000/api/users", user);
  return response.data;
});

export const userSlice = createSlice({
  name: "user",
  initialState: {
    userDate: {
      name: "",
      email: "",
    },

    loading: false,
    error: false,
  },
  //  reducers: {
  //    addUser: (state, action) => {
  //     state.name = action.payload.name;
  //     state.email = action.payload.email;
  //    },

  //    startUser: (state, action) => {
  //     state.loading = true;
  //    },
  //    successUser: (state, action) => {
  //     state.userDate = action.payload;
  //     state.loading=null;
  //     // state.loading=false;
  //    },
  //    errorUser: (state, action) => {
  //     // state.loading = null;
  //     state.loading = false;
  //     state.error = true;
  //    }
  //  }
  extraReducers: {
    [addUser.pending]: (state) => {
      state.loading = true;
    },
    [addUser.fulfilled]: (state, action) => {
      state.userDate = action.payload;
      state.loading = null;
    },
    [addUser.rejected]: (state, action) => {
      state.loading = false;
      state.error = true;
    },
  },
});

// export const {   } = userSlice.actions

// export const { addUser , startUser , successUser , errorUser} = userSlice.actions;
export default userSlice.reducer;
