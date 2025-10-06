
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:32:30 GMT+0530 (India Standard Time)
 * Function Component: Reducer file of Product...
*/
//Sagas Effects..
import { all, fork, put, takeEvery } from "redux-saga/effects";

//Action Types..
import {
    ADD_PRODUCT,
    EDIT_PRODUCT,
    DELETE_PRODUCT,
    LIST_PRODUCT,
} from "Store/types";

//import functions from Action methods..
import {

    addProductSuccess,
    addProductFailure,

    editProductSuccess,
    editProductFailure,

    deleteProductSuccess,
    deleteProductFailure,

    listProductSuccess,
    listProductFailure,

} from "./Action";


/* Create Sagas method for Add Product */
function* addProductSaga() {

    yield takeEvery(ADD_PRODUCT, function* addProductAPI({ payload }) {

        const data = localStorage.getItem('ProductList');
        let request = '';

        if (data) {
            request = [...JSON.parse(data), { id: Math.random(), ...payload }];
        } else {
            request = [{ ...payload }];
        }
        localStorage.setItem('ProductList', JSON.stringify(request));

        const response = { data: { msg: 'Successfully added data' } };

        try {
            if (response.returnCode === 9) {
                yield put(addProductSuccess(response));
            } else {
                yield put(addProductFailure(response));
            }
        } catch (error) {
            yield put(addProductFailure(error));
        }
    });
}


/* Create Sagas method for Edit Product */
function* editProductSaga() {

    yield takeEvery(EDIT_PRODUCT, function* editProductAPI({ payload }) {

        let data = [];
        data = JSON.parse(localStorage.getItem('ProductList')).map((item) => item.id === payload.id ? payload : item);
        localStorage.setItem('ProductList', JSON.stringify(data));

        const response = { data: { msg: 'Successfully updated data' } };

        try {
            if (response.returnCode === 9) {
                yield put(editProductSuccess(response));
            } else {
                yield put(editProductFailure(response));
            }
        } catch (error) {
            yield put(editProductFailure(error));
        }
    });
}


/* Create Sagas method for Delete Product */
function* deleteProductSaga() {

    yield takeEvery(DELETE_PRODUCT, function* deleteProductAPI({ payload }) {

        let data = [];
        data = JSON.parse(localStorage.getItem('ProductList')).filter((item) => item.id !== payload);
        localStorage.setItem('ProductList', JSON.stringify(data));

        const response = { data: { msg: 'Successfully deleted data' } };

        try {
            if (response.returnCode === 9) {
                yield put(deleteProductSuccess(response));
            } else {
                yield put(deleteProductFailure(response));
            }
        } catch (error) {
            yield put(deleteProductFailure(error));
        }
    });
}


/* Create Sagas method for List Product */
function* listProductSaga() {

    yield takeEvery(LIST_PRODUCT, function* listProductAPI({ payload }) {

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

        try {
            if (response.returnCode === 9) {
                yield put(listProductSuccess(response));
            } else {
                yield put(listProductFailure(response));
            }
        } catch (error) {
            yield put(listProductFailure(error));
        }
    });
}


/* Export methods to rootSagas */
export default function* rootSaga() {
    yield all([
        fork(addProductSaga),
        fork(editProductSaga),
        fork(deleteProductSaga),
        fork(listProductSaga),
    ]);
}

//  file end here ---