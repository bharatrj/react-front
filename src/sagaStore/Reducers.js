import { combineReducers } from "redux";


import UserReducer from './public/user/Reducer';
import ProductReducer from './ecommerce/product/Reducer';


const reducers = combineReducers({
    UserReducer,
    ProductReducer,
})

export default reducers;
