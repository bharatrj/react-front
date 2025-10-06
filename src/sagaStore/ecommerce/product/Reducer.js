
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:32:30 GMT+0530 (India Standard Time)
 * Function Component: Reducer file of Product...
*/

// Importing action types 
import {

    //To Add Product
    ADD_PRODUCT,
    ADD_PRODUCT_SUCCESS,
    ADD_PRODUCT_FAILURE,

    //To Edit Product
    EDIT_PRODUCT,
    EDIT_PRODUCT_SUCCESS,
    EDIT_PRODUCT_FAILURE,

    //To Delete Product
    DELETE_PRODUCT,
    DELETE_PRODUCT_SUCCESS,
    DELETE_PRODUCT_FAILURE,

    //To Get List of Product
    LIST_PRODUCT,
    LIST_PRODUCT_SUCCESS,
    LIST_PRODUCT_FAILURE,

} from 'Store/types';


const INIT_STATE = {
  loading: false,
  AddProduct: {},
  EditProduct: {},
  DeleteProduct: {},
  ListProduct: [],
}

const ProductReducer = (state = INIT_STATE, action) => {

  if (typeof state === 'undefined') {
      return INIT_STATE;
  }

  switch (action.type) {

      //For Add A Product Data...
      case ADD_PRODUCT:
          return { ...state, loading: true, AddProduct: {} };

      case ADD_PRODUCT_SUCCESS:
      case ADD_PRODUCT_FAILURE:
          return { ...state, loading: false, AddProduct: action.payload };

      //For Edit A Product Data...
      case EDIT_PRODUCT:
          return { ...state, loading: true, EditProduct: {} };

      case EDIT_PRODUCT_SUCCESS:
      case EDIT_PRODUCT_FAILURE:
          return { ...state, loading: false, EditProduct: action.payload };

      //For Delete A Product Data...
      case DELETE_PRODUCT:
          return { ...state, loading: true, DeleteProduct: {} };

      case DELETE_PRODUCT_SUCCESS:
      case DELETE_PRODUCT_FAILURE:
          return { ...state, loading: false, DeleteProduct: action.payload };

      //For Display Product Report Data...
      case LIST_PRODUCT:
          return { ...state, loading: true, ListProduct: [] };

      case LIST_PRODUCT_SUCCESS:
      case LIST_PRODUCT_FAILURE:
          return { ...state, loading: false, ListProduct: action.payload };

      default:
          return { ...state };
  }
};


export default ProductReducer;

//  file end here ---