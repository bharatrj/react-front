import { all } from "redux-saga/effects";

// imported sagas
import userSagas from "./public/user/LocalSaga";
import productSagas from "./ecommerce/product/LocalSaga";


export default function* rootSaga() {
    yield all([
        productSagas(),
        userSagas(),
    ]);
}
