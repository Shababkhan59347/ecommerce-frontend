import { configureStore } from "@reduxjs/toolkit";
import CreateSagaMiddleware from"redux-saga"

import RootReducers from "./Reducers/RootReducers";
import RootSaga from"./Sagas/RootSaga"

 const Saga = CreateSagaMiddleware()

 const Store = configureStore({
    reducer: RootReducers,
    middleware:()=>[Saga]
 })

 export default Store
 Saga.run(RootSaga)