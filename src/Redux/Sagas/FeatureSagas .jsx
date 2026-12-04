import { put,takeEvery } from "redux-saga/effects";
import {CREATE_FEATURE,CREATE_FEATURE_RED,GET_FEATURE,GET_FEATURE_RED,UPDATE_FEATURE,UPDATE_FEATURE_RED,DELETE_FEATURE,DELETE_FEATURE_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("feature",action.payload) //if data has no file
    yield put({type:CREATE_FEATURE_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("feature",action.payload) //if data has no file
    yield put({type:GET_FEATURE_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("feature",action.payload)               //if data has no file
    //yield updateMultipartRecord("feature",action.payload)    //if data has one file field
    yield put({type:UPDATE_FEATURE_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("feature",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("feature",action.payload)    //if data has one file field
//     yield put({UPDATE_FEATURE_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("feature",action.payload) //if data has no file
    yield put({type:DELETE_FEATURE_RED,payload:action.payload})
}
export default function* FeatureSagas(){             //watcher
yield takeEvery(CREATE_FEATURE,createSaga)
yield takeEvery(GET_FEATURE,getSaga)
yield takeEvery(UPDATE_FEATURE,updateSaga)
yield takeEvery(DELETE_FEATURE,deleteSaga)

}
