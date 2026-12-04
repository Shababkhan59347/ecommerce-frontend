import { put,takeEvery } from "redux-saga/effects";
import {CREATE_SUBCATEGORY,CREATE_SUBCATEGORY_RED,GET_SUBCATEGORY,GET_SUBCATEGORY_RED,UPDATE_SUBCATEGORY,UPDATE_SUBCATEGORY_RED,DELETE_SUBCATEGORY,DELETE_SUBCATEGORY_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("subcategory",action.payload) //if data has no file
    yield put({type:CREATE_SUBCATEGORY_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("subcategory",action.payload) //if data has no file
    yield put({type:GET_SUBCATEGORY_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("subcategory",action.payload)               //if data has no file
    //yield updateMultipartRecord("subcategory",action.payload)    //if data has one file field
    yield put({type:UPDATE_SUBCATEGORY_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("subcategory",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("subcategory",action.payload)    //if data has one file field
//     yield put({UPDATE_SUBCATEGORY_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("subcategory",action.payload) //if data has no file
    yield put({type:DELETE_SUBCATEGORY_RED,payload:action.payload})
}
export default function* SubcategorySagas(){             //watcher
yield takeEvery(CREATE_SUBCATEGORY,createSaga)
yield takeEvery(GET_SUBCATEGORY,getSaga)
yield takeEvery(UPDATE_SUBCATEGORY,updateSaga)
yield takeEvery(DELETE_SUBCATEGORY,deleteSaga)

}