/**
 * Developed By: Bharat Jograna
 * Created on: Tue 30 Sep 2025
 * Redux Store
*/
import { createStore, applyMiddleware, compose } from 'redux';
import createSagaMiddleware from "redux-saga";
import reducers from './Reducers';
import RootSaga from "./Sagas";

// create the saga middleware
const sagaMiddleware = createSagaMiddleware();
const middlewares = [sagaMiddleware];

export function storeConfiguration(initialState) {

    const store = createStore(
        reducers,
        initialState,
        compose(applyMiddleware(...middlewares))
    );

    sagaMiddleware.run(RootSaga);

    // refer https://stackoverflow.com/questions/57533835/setup-saga-middleware-with-redux-starter-kits-configurestore
    // const store1 = configureStore({
    //     reducer: reducers,
    //     middleware: middlewares,
    //     devTools: process.env.NODE_ENV !== 'production',
    //     preloadedState: initialState,
    // })

    // RootSaga(sagaMiddleware);

    if (module.hot) {
        // Enable Webpack hot module replacement for reducers
        module.hot.accept('./Reducers', () => {
            const nextRootReducer = require('./Reducers');
            store.replaceReducer(nextRootReducer);
        });
    }

    return store;
}
