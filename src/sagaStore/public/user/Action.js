
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:32:02 GMT+0530 (India Standard Time)
 * Function Component: Actions file of User...
*/

// Importing action types 
import {

    //To Add User
    LOGIN_USER,
    LOGIN_USER_SUCCESS,
    LOGIN_USER_FAILURE,

    //To Add User
    ADD_USER,
    ADD_USER_SUCCESS,
    ADD_USER_FAILURE,

    //To Edit User
    EDIT_USER,
    EDIT_USER_SUCCESS,
    EDIT_USER_FAILURE,

    //To Delete User
    DELETE_USER,
    DELETE_USER_SUCCESS,
    DELETE_USER_FAILURE,

    //To Get List of User
    LIST_USER,
    LIST_USER_SUCCESS,
    LIST_USER_FAILURE,

} from 'Store/types';


/**
    * For Add a User Data...
*/
// Redux Action To Add User Data
const loginUser = (request) => ({
    type: LOGIN_USER,
    payload: request
});

// Redux Action To Add User Data Success
const loginUserSuccess = (response) => ({
    type: LOGIN_USER_SUCCESS,
    payload: response
});

// Redux Action To Add User Data Failure
const loginUserFailure = (error) => ({
    type: LOGIN_USER_FAILURE,
    payload: error
});


/**
    * For Add a User Data...
*/
// Redux Action To Add User Data
const addUser = (request) => ({
    type: ADD_USER,
    payload: request
});

// Redux Action To Add User Data Success
const addUserSuccess = (response) => ({
    type: ADD_USER_SUCCESS,
    payload: response
});

// Redux Action To Add User Data Failure
const addUserFailure = (error) => ({
    type: ADD_USER_FAILURE,
    payload: error
});


/**
    * For Edit A User Data...
*/
// Redux Action To Edit User Data
const editUser = (request) => ({
    type: EDIT_USER,
    payload: request
});

// Redux Action To Edit User Data Success
const editUserSuccess = (response) => ({
    type: EDIT_USER_SUCCESS,
    payload: response
});

// Redux Action To Edit User Data Failure
const editUserFailure = (error) => ({
    type: EDIT_USER_FAILURE,
    payload: error
});


/**
    * For Delete A User Data...
*/
// Redux Action To Delete User Data
const deleteUser = (request) => ({
    type: DELETE_USER,
    payload: request
});

// Redux Action To Delete User Data Success
const deleteUserSuccess = (response) => ({
    type: DELETE_USER_SUCCESS,
    payload: response
});

// Redux Action To Delete User Data Failure
const deleteUserFailure = (error) => ({
    type: DELETE_USER_FAILURE,
    payload: error
});


/**
    * For Display User Report Data...
*/
// Redux Action To Display User Report Data
const listUser = (request) => ({
    type: LIST_USER,
    payload: request
});

// Redux Action To Display User Report Data Success
const listUserSuccess = (response) => ({
    type: LIST_USER_SUCCESS,
    payload: response
});

// Redux Action To Display User Report Data Failure
const listUserFailure = (error) => ({
    type: LIST_USER_FAILURE,
    payload: error
});


export {

    loginUser,
    loginUserSuccess,
    loginUserFailure,

    addUser,
    addUserSuccess,
    addUserFailure,

    editUser,
    editUserSuccess,
    editUserFailure,

    deleteUser,
    deleteUserSuccess,
    deleteUserFailure,

    listUser,
    listUserSuccess,
    listUserFailure,

}

//  file end here ---