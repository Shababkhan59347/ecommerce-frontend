import { put,takeEvery } from "redux-saga/effects";
import {CREATE_PRODUCT,CREATE_PRODUCT_RED,GET_PRODUCT,GET_PRODUCT_RED,UPDATE_PRODUCT,UPDATE_PRODUCT_RED,DELETE_PRODUCT,DELETE_PRODUCT_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("product",action.payload) //if data has no file
    yield put({type:CREATE_PRODUCT_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("product",action.payload) //if data has no file
    yield put({type:GET_PRODUCT_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("product",action.payload)               //if data has no file
    //yield updateMultipartRecord("product",action.payload)    //if data has one file field
    yield put({type:UPDATE_PRODUCT_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("product",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("product",action.payload)    //if data has one file field
//     yield put({UPDATE_PRODUCT_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("product",action.payload) //if data has no file
    yield put({type:DELETE_PRODUCT_RED,payload:action.payload})
}
export default function* ProductSagas(){             //watcher
yield takeEvery(CREATE_PRODUCT,createSaga)
yield takeEvery(GET_PRODUCT,getSaga)
yield takeEvery(UPDATE_PRODUCT,updateSaga)
yield takeEvery(DELETE_PRODUCT,deleteSaga)

}

