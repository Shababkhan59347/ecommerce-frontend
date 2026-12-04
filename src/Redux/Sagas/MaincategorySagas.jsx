import { put,takeEvery } from "redux-saga/effects";
import {CREATE_MAINCATEGORY,CREATE_MAINCATEGORY_RED,GET_MAINCATEGORY,GET_MAINCATEGORY_RED,UPDATE_MAINCATEGORY,UPDATE_MAINCATEGORY_RED,DELETE_MAINCATEGORY,DELETE_MAINCATEGORY_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("maincategory",action.payload) //if data has no file
    yield put({type: CREATE_MAINCATEGORY_RED, payload:response})
}

function*getSaga(action){
    let response = yield getRecord("maincategory",action.payload) //if data has no file
    yield put({type: GET_MAINCATEGORY_RED, payload:response})
}
function*updateSaga(action){
    yield updateRecord("maincategory",action.payload)               //if data has no file
    //yield updateMultipartRecord("maincategory",action.payload)    //if data has one file field
    yield put({type: UPDATE_MAINCATEGORY_RED, payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("maincategory",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("maincategory",action.payload)    //if data has one file field
//     yield put({UPDATE_MAINCATEGORY_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("maincategory",action.payload) //if data has no file
    yield put({type: DELETE_MAINCATEGORY_RED, payload:action.payload})
}
export default function* MaincategorySagas(){             //watcher
yield takeEvery(CREATE_MAINCATEGORY,createSaga)
yield takeEvery(GET_MAINCATEGORY,getSaga)
yield takeEvery(UPDATE_MAINCATEGORY,updateSaga)
yield takeEvery(DELETE_MAINCATEGORY,deleteSaga)

}