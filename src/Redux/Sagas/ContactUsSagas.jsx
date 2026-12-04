import { put,takeEvery } from "redux-saga/effects";
import {CREATE_CONTACT_US,CREATE_CONTACT_US_RED,GET_CONTACT_US,GET_CONTACT_US_RED,UPDATE_CONTACT_US,UPDATE_CONTACT_US_RED,DELETE_CONTACT_US,DELETE_CONTACT_US_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("ContactUs",action.payload) //if data has no file
    yield put({type:CREATE_CONTACT_US_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("ContactUs",action.payload) //if data has no file
    yield put({type:GET_CONTACT_US_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("ContactUs",action.payload)               //if data has no file
    //yield updateMultipartRecord("ContactUs",action.payload)    //if data has one file field
    yield put({type:UPDATE_CONTACT_US_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("ContactUs",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("ContactUs",action.payload)    //if data has one file field
//     yield put({UPDATE_CONTACT_US_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("ContactUs",action.payload) //if data has no file
    yield put({type:DELETE_CONTACT_US_RED,payload:action.payload})
}
export default function* ContactUsSagas(){             //watcher
yield takeEvery(CREATE_CONTACT_US,createSaga)
yield takeEvery(GET_CONTACT_US,getSaga)
yield takeEvery(UPDATE_CONTACT_US,updateSaga)
yield takeEvery(DELETE_CONTACT_US,deleteSaga)

}