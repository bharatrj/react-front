import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const addProduct = createAsyncThunk("ADD_PRODUCT", async (payload, thunkAPI) => {
  try {

    const data = localStorage.getItem('ProductList');
    let request = '';

    if (data) {
      request = [...JSON.parse(data), { id: Math.random(), ...payload }];
    } else {
      request = [{ ...payload }];
    }
    localStorage.setItem('ProductList', JSON.stringify(request));

    return { data: { msg: 'Successfully added data' } };

  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const editProduct = createAsyncThunk("EDIT_PRODUCT", async (payload, thunkAPI) => {
  try {

    let data = [];
    data = JSON.parse(localStorage.getItem('ProductList')).map((item) => item.id === payload.id ? payload : item);
    localStorage.setItem('ProductList', JSON.stringify(data));

    return { data: { msg: 'Successfully updated data' } };

  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const deleteProduct = createAsyncThunk("DELETE_PRODUCT", async (payload, thunkAPI) => {
  try {

    let data = [];
    data = JSON.parse(localStorage.getItem('ProductList')).filter((item) => item.id !== payload);
    localStorage.setItem('ProductList', JSON.stringify(data));

    return { data: { msg: 'Successfully deleted data' } };

  } catch (error) {
    return thunkAPI.rejectWithValue({});
  }
});

export const listProduct = createAsyncThunk("LIST_PRODUCT", async (payload, thunkAPI) => {
  try {

    let response = {};

    if (localStorage.getItem('ProductList')) {
      response = { response: JSON.parse(localStorage.getItem('ProductList')) }
    } else {
      response = {
        response: [
          {
            image: '',
            name: 'macbook pro',
            description: 'macbook pro with m4 latest chip',
            usage: '',
            other: '5% cashback on xyz credit card',
            price: '₹:1,50,000/-',
            weight: '2.5kg',
            stock: '10',
            status: 'Availabe',
            id: (Math.random()),
          }
        ]
      }
      localStorage.setItem('ProductList', JSON.stringify(response.response));
    }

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
