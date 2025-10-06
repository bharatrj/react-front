import { configureStore } from "@reduxjs/toolkit";


import UserReducer from './public/user';
import ProductReducer from './ecommerce/product';


export const storeConfiguration = configureStore({
  reducer: {
    UserReducer,
    ProductReducer,
  },
});
