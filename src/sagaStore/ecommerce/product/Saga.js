
/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025 17:32:30 GMT+0530 (India Standard Time)
 * Function Component: Reducer file of Product...
*/
//Sagas Effects..
import { all, call, fork, put, takeEvery } from "redux-saga/effects";
import { callRestAPI } from 'Store/ReduxHelper';
import Config from "Config";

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

        const response = yield call(() => (callRestAPI('post', Config.BackEndURL + '/product/create-product', payload)), payload);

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

      const response = yield call(() => (callRestAPI('put', Config.BackEndURL + '/product/update-product', payload)), payload);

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

      const response = yield call(() => (callRestAPI('delete', Config.BackEndURL + '/product/delete-product/' + payload)), payload);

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

        const response = yield call(() => (callRestAPI('get', Config.BackEndURL + '/product/list-product', payload)), payload);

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