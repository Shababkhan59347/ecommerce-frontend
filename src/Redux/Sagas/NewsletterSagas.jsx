import { put,takeEvery } from "redux-saga/effects";
import {CREATE_NEWSLETTER,CREATE_NEWSLETTER_RED,GET_NEWSLETTER,GET_NEWSLETTER_RED,UPDATE_NEWSLETTER,UPDATE_NEWSLETTER_RED,DELETE_NEWSLETTER,DELETE_NEWSLETTER_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("Newsletter",action.payload) //if data has no file
    yield put({type:CREATE_NEWSLETTER_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("Newsletter",action.payload) //if data has no file
    yield put({type:GET_NEWSLETTER_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("Newsletter",action.payload)               //if data has no file
    //yield updateMultipartRecord("Newsletter",action.payload)    //if data has one file field
    yield put({type:UPDATE_NEWSLETTER_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("Newsletter",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("Newsletter",action.payload)    //if data has one file field
//     yield put({UPDATE_NEWSLETTER_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("Newsletter",action.payload) //if data has no file
    yield put({type:DELETE_NEWSLETTER_RED,payload:action.payload})
}
export default function* NewsletterSagas(){             //watcher
yield takeEvery(CREATE_NEWSLETTER,createSaga)
yield takeEvery(GET_NEWSLETTER,getSaga)
yield takeEvery(UPDATE_NEWSLETTER,updateSaga)
yield takeEvery(DELETE_NEWSLETTER,deleteSaga)

}