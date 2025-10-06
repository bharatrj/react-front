
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 27:32:30 GMT+0530 (India Standard Time)
 * Function Component: Actions file of Product...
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


/**
    * For Add a Product Data...
*/
// Redux Action To Add Product Data
const addProduct = (request) => ({
    type: ADD_PRODUCT,
    payload: request
});

// Redux Action To Add Product Data Success
const addProductSuccess = (response) => ({
    type: ADD_PRODUCT_SUCCESS,
    payload: response
});

// Redux Action To Add Product Data Failure
const addProductFailure = (error) => ({
    type: ADD_PRODUCT_FAILURE,
    payload: error
});


/**
    * For Edit A Product Data...
*/
// Redux Action To Edit Product Data
const editProduct = (request) => ({
    type: EDIT_PRODUCT,
    payload: request
});

// Redux Action To Edit Product Data Success
const editProductSuccess = (response) => ({
    type: EDIT_PRODUCT_SUCCESS,
    payload: response
});

// Redux Action To Edit Product Data Failure
const editProductFailure = (error) => ({
    type: EDIT_PRODUCT_FAILURE,
    payload: error
});


/**
    * For Delete A Product Data...
*/
// Redux Action To Delete Product Data
const deleteProduct = (request) => ({
    type: DELETE_PRODUCT,
    payload: request
});

// Redux Action To Delete Product Data Success
const deleteProductSuccess = (response) => ({
    type: DELETE_PRODUCT_SUCCESS,
    payload: response
});

// Redux Action To Delete Product Data Failure
const deleteProductFailure = (error) => ({
    type: DELETE_PRODUCT_FAILURE,
    payload: error
});


/**
    * For Display Product Report Data...
*/
// Redux Action To Display Product Report Data
const listProduct = (request) => ({
    type: LIST_PRODUCT,
    payload: request
});

// Redux Action To Display Product Report Data Success
const listProductSuccess = (response) => ({
    type: LIST_PRODUCT_SUCCESS,
    payload: response
});

// Redux Action To Display Product Report Data Failure
const listProductFailure = (error) => ({
    type: LIST_PRODUCT_FAILURE,
    payload: error
});


export {

    addProduct,
    addProductSuccess,
    addProductFailure,

    editProduct,
    editProductSuccess,
    editProductFailure,

    deleteProduct,
    deleteProductSuccess,
    deleteProductFailure,

    listProduct,
    listProductSuccess,
    listProductFailure,

}

//  file end here ---