
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:32:02 GMT+0530 (India Standard Time)
 * Function Component: Reducer file of User...
*/
//Sagas Effects..
import { all, call, fork, put, takeEvery } from "redux-saga/effects";
import { callRestAPI } from 'Store/ReduxHelper';
import Config from "Config";

//Action Types..
import {
    LOGIN_USER,
    ADD_USER,
    EDIT_USER,
    DELETE_USER,
    LIST_USER,
} from "Store/types";

//import functions from Action methods..
import {

    loginUserSuccess,
    loginUserFailure,

    addUserSuccess,
    addUserFailure,

    editUserSuccess,
    editUserFailure,

    deleteUserSuccess,
    deleteUserFailure,

    listUserSuccess,
    listUserFailure,

} from "./Action";


/* Create Sagas method for Add User */
function* loginUserSaga() {

    yield takeEvery(LOGIN_USER, function* loginUserAPI({ payload }) {

        const response = yield call(() => (callRestAPI('post', Config.BackEndURL + '/user/login-user', payload)), payload);

        try {
            if (response.returnCode === 9) {
                yield put(loginUserSuccess(response));
            } else {
                yield put(loginUserFailure(response));
            }
        } catch (error) {
            yield put(loginUserFailure(error));
        }
    });
}


/* Create Sagas method for Add User */
function* addUserSaga() {

    yield takeEvery(ADD_USER, function* addUserAPI({ payload }) {

        const response = yield call(() => (callRestAPI('post', Config.BackEndURL + '/user/create-user', payload)), payload);

        try {
            if (response.returnCode === 9) {
                yield put(addUserSuccess(response));
            } else {
                yield put(addUserFailure(response));
            }
        } catch (error) {
            yield put(addUserFailure(error));
        }
    });
}


/* Create Sagas method for Edit User */
function* editUserSaga() {

    yield takeEvery(EDIT_USER, function* editUserAPI({ payload }) {

      const response = yield call(() => (callRestAPI('put', Config.BackEndURL + '/user/update-user', payload)), payload);

          try {
              if (response.returnCode === 9) {
                  yield put(editUserSuccess(response));
              } else {
                  yield put(editUserFailure(response));
              }
          } catch (error) {
              yield put(editUserFailure(error));
          }
      });
}


/* Create Sagas method for Delete User */
function* deleteUserSaga() {

    yield takeEvery(DELETE_USER, function* deleteUserAPI({ payload }) {

      const response = yield call(() => (callRestAPI('delete', Config.BackEndURL + '/user/delete-user/' + payload)), payload);

          try {
              if (response.returnCode === 9) {
                  yield put(deleteUserSuccess(response));
              } else {
                  yield put(deleteUserFailure(response));
              }
          } catch (error) {
              yield put(deleteUserFailure(error));
          }
      });
}


/* Create Sagas method for List User */
function* listUserSaga() {

    yield takeEvery(LIST_USER, function* listUserAPI({ payload }) {

        const response = yield call(() => (callRestAPI('get', Config.BackEndURL + '/user/list-user', payload)), payload);

        try {
            if (response.returnCode === 9) {
                yield put(listUserSuccess(response));
            } else {
                yield put(listUserFailure(response));
            }
        } catch (error) {
            yield put(listUserFailure(error));
        }
    });
}


/* Export methods to rootSagas */
export default function* rootSaga() {
    yield all([
        fork(loginUserSaga),
        fork(addUserSaga),
        fork(editUserSaga),
        fork(deleteUserSaga),
        fork(listUserSaga),
    ]);
}

//  file end here ---