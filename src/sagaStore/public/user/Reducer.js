
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:32:02 GMT+0530 (India Standard Time)
 * Function Component: Reducer file of User...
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


const INIT_STATE = {
  loading: false,
  LoginUser: {},
  AddUser: {},
  EditUser: {},
  DeleteUser: {},
  ListUser: [],
}

const UserReducer = (state = INIT_STATE, action) => {

  if (typeof state === 'undefined') {
      return INIT_STATE;
  }

  switch (action.type) {

      //For Add A User Data...
      case LOGIN_USER:
          return { ...state, loading: true, LoginUser: {} };

      case LOGIN_USER_SUCCESS:
      case LOGIN_USER_FAILURE:
          return { ...state, loading: false, LoginUser: action.payload };

      //For Add A User Data...
      case ADD_USER:
          return { ...state, loading: true, AddUser: {} };

      case ADD_USER_SUCCESS:
      case ADD_USER_FAILURE:
          return { ...state, loading: false, AddUser: action.payload };

      //For Edit A User Data...
      case EDIT_USER:
          return { ...state, loading: true, EditUser: {} };

      case EDIT_USER_SUCCESS:
      case EDIT_USER_FAILURE:
          return { ...state, loading: false, EditUser: action.payload };

      //For Delete A User Data...
      case DELETE_USER:
          return { ...state, loading: true, DeleteUser: {} };

      case DELETE_USER_SUCCESS:
      case DELETE_USER_FAILURE:
          return { ...state, loading: false, DeleteUser: action.payload };

      //For Display User Report Data...
      case LIST_USER:
          return { ...state, loading: true, ListUser: [] };

      case LIST_USER_SUCCESS:
      case LIST_USER_FAILURE:
          return { ...state, loading: false, ListUser: action.payload };

      default:
          return { ...state };
  }
};


export default UserReducer;

//  file end here ---