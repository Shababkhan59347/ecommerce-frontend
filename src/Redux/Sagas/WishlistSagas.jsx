import { put,takeEvery } from "redux-saga/effects";
import {CREATE_WISHLIST,CREATE_WISHLIST_RED,GET_WISHLIST,GET_WISHLIST_RED,UPDATE_WISHLIST,UPDATE_WISHLIST_RED,DELETE_WISHLIST,DELETE_WISHLIST_RED}from "../Constant"
import{createRecord, getRecord,deleteRecord,updateRecord} from "./Services/index"

function*createSaga(action){
    let response = yield createRecord("wishlist",action.payload) //if data has no file
    yield put({type:CREATE_WISHLIST_RED,payload:response})
}

function*getSaga(action){
    let response = yield getRecord("wishlist",action.payload) //if data has no file
    yield put({type:GET_WISHLIST_RED,payload:response})
}
function*updateSaga(action){
    yield updateRecord("wishlist",action.payload)               //if data has no file
    //yield updateMultipartRecord("wishlist",action.payload)    //if data has one file field
    yield put({type:UPDATE_WISHLIST_RED,payload: action.payload})

//  in case of real backend
//  let response=yield updateRecord("wishlist",action.payload)               //if data has no file
// let response=yield updateMultipartRecord("wishlist",action.payload)    //if data has one file field
//     yield put({UPDATE_WISHLIST_RED,payload: action.payload})
}

function*deleteSaga(action){
    yield deleteRecord("wishlist",action.payload) //if data has no file
    yield put({type:DELETE_WISHLIST_RED,payload:action.payload})
}
export default function* WishlistSagas(){             //watcher
yield takeEvery(CREATE_WISHLIST,createSaga)
yield takeEvery(GET_WISHLIST,getSaga)
yield takeEvery(UPDATE_WISHLIST,updateSaga)
yield takeEvery(DELETE_WISHLIST,deleteSaga)

}