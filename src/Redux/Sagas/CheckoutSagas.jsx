import { put,takeEvery } from "redux-saga/effects";
import {CREATE_CHECKOUT,CREATE_CHECKOUT_RED,GET_CHECKOUT,GET_CHECKOUT_RED,UPDATE_CHECKOUT,UPDATE_CHECKOUT_RED,DELETE_CHECKOUT,DELETE_CHECKOUT_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("checkout",action.payload) //if data has no file
    yield put({type:CREATE_CHECKOUT_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("checkout",action.payload) //if data has no file
    yield put({type:GET_CHECKOUT_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("checkout",action.payload)               //if data has no file
    //yield updateMultipartRecord("checkout",action.payload)    //if data has one file field
    yield put({type:UPDATE_CHECKOUT_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("checkout",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("checkout",action.payload)    //if data has one file field
//     yield put({UPDATE_CHECKOUT_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("checkout",action.payload) //if data has no file
    yield put({type:DELETE_CHECKOUT_RED,payload:action.payload})
}
export default function* CheckoutSagas(){             //watcher
yield takeEvery(CREATE_CHECKOUT,createSaga)
yield takeEvery(GET_CHECKOUT,getSaga)
yield takeEvery(UPDATE_CHECKOUT,updateSaga)
yield takeEvery(DELETE_CHECKOUT,deleteSaga)

}