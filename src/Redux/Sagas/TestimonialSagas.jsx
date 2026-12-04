import { put,takeEvery } from "redux-saga/effects";
import {CREATE_TESTIMONIAL,CREATE_TESTIMONIAL_RED,GET_TESTIMONIAL,GET_TESTIMONIAL_RED,UPDATE_TESTIMONIAL,UPDATE_TESTIMONIAL_RED,DELETE_TESTIMONIAL,DELETE_TESTIMONIAL_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("testimonial",action.payload) //if data has no file
    yield put({type:CREATE_TESTIMONIAL_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("testimonial",action.payload) //if data has no file
    yield put({type:GET_TESTIMONIAL_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("testimonial",action.payload)               //if data has no file
    //yield updateMultipartRecord("testimonial",action.payload)    //if data has one file field
    yield put({type:UPDATE_TESTIMONIAL_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("testimonial",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("testimonial",action.payload)    //if data has one file field
//     yield put({UPDATE_TESTIMONIAL_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("testimonial",action.payload) //if data has no file
    yield put({type:DELETE_TESTIMONIAL_RED,payload:action.payload})
}
export default function* TestimonialSagas(){             //watcher
yield takeEvery(CREATE_TESTIMONIAL,createSaga)
yield takeEvery(GET_TESTIMONIAL,getSaga)
yield takeEvery(UPDATE_TESTIMONIAL,updateSaga)
yield takeEvery(DELETE_TESTIMONIAL,deleteSaga)

}