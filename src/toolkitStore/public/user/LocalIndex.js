import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { callRestAPI } from 'Store/ReduxHelper';
import Config from "Config";

export const loginUser = createAsyncThunk("LOGIN_USER", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/user/create-user', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const addUser = createAsyncThunk("ADD_USER", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/user/create-user', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const editUser = createAsyncThunk("EDIT_USER", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/user/update-user', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const deleteUser = createAsyncThunk("DELETE_USER", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/user/delete-user', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const listUser = createAsyncThunk("LIST_USER", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/user/list-user', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue([]);
  }
});

const initialState = {
  loading: false,
  LoginUser: {},
  AddUser: {},
  EditUser: {},
  DeleteUser: {},
  ListUser: [],
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    reset: (state) => {
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.LoginUser = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.LoginUser = action.payload;
      })

      .addCase(addUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        state.loading = false;
        state.AddUser = action.payload;
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        state.AddUser = action.payload;
      })

      .addCase(editUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(editUser.fulfilled, (state, action) => {
        state.loading = false;
        state.EditUser = action.payload;
      })
      .addCase(editUser.rejected, (state, action) => {
        state.loading = false;
        state.EditUser = action.payload;
      })

      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.DeleteUser = action.payload;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.DeleteUser = action.payload;
      })

      .addCase(listUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(listUser.fulfilled, (state, action) => {
        state.loading = false;
        state.ListUser = action.payload;
      })
      .addCase(listUser.rejected, (state, action) => {
        state.loading = false;
        state.ListUser = action.payload;
      })

  },
});

export const { reset } = userSlice.actions;
export default userSlice.reducer;
