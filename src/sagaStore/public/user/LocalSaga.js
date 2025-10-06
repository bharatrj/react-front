
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:32:02 GMT+0530 (India Standard Time)
 * Function Component: Reducer file of User...
*/
//Sagas Effects..
import { all, fork, put, takeEvery } from "redux-saga/effects";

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

        let data = [];
        data = JSON.parse(localStorage.getItem('UserList')).map((item) => item.password === payload.password);

        const response = { data: { msg: data.fullname + 'User login successfully.' } };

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

        const data = localStorage.getItem('UserList');
        let request = '';

        if (data) {
            request = JSON.stringify(JSON.parse(localStorage.getItem('UserList')).push({ ...payload }));
        } else {
            request = JSON.stringify([{ ...payload }]);
        }
        localStorage.setItem('UserList', request);

        const response = { data: { msg: 'Successfully added data' } };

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

        let data = [];
        data = JSON.parse(localStorage.getItem('UserList')).map((item) => item.name === payload.name ? payload : item);
        localStorage.setItem('UserList', JSON.stringify(data));

        const response = { data: { msg: 'Successfully updated data' } };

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

        let data = [];
        data = JSON.parse(localStorage.getItem('UserList')).filter((item) => item.name !== payload.name);
        localStorage.setItem('UserList', JSON.stringify(data));

        const response = { data: { msg: 'Successfully deleted data' } };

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

        const response = localStorage.getItem('UserList')
            ? JSON.parse(localStorage.getItem('UserList'))
            : {
                response: [
                    {
                        fullname: 'Bharat Jograna',
                        mobileno: '7698780126',
                        email: 'bharatjograna@hotmail.com',
                        password: 'BharatRJ',
                        birthdate: '20-05-1997',
                        gender: 'male',
                        avatar: '',
                    }
                ]
            };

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