import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { callRestAPI } from 'Store/ReduxHelper';
import Config from "Config";

export const addProduct = createAsyncThunk("ADD_PRODUCT", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/product/create-product', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const editProduct = createAsyncThunk("EDIT_PRODUCT", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/product/update-product', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const deleteProduct = createAsyncThunk("DELETE_PRODUCT", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/product/delete-product', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const listProduct = createAsyncThunk("LIST_PRODUCT", async (payload, thunkAPI) => {
  try {
    const response = await callRestAPI('post', Config.BackEndURL + '/product/list-product', payload);
    return response;
  } catch (error) {
    return thunkAPI.rejectWithValue([]);
  }
});

const initialState = {
  loading: false,
  AddProduct: {},
  EditProduct: {},
  DeleteProduct: {},
  ListProduct: [],
};

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    reset: (state) => {
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(addProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.AddProduct = action.payload;
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.loading = false;
        state.AddProduct = action.payload;
      })

      .addCase(editProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.EditProduct = action.payload;
      })
      .addCase(editProduct.rejected, (state, action) => {
        state.loading = false;
        state.EditProduct = action.payload;
      })

      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.DeleteProduct = action.payload;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.DeleteProduct = action.payload;
      })

      .addCase(listProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(listProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.ListProduct = action.payload;
      })
      .addCase(listProduct.rejected, (state, action) => {
        state.loading = false;
        state.ListProduct = action.payload;
      })

  },
});

export const { reset } = productSlice.actions;
export default productSlice.reducer;
