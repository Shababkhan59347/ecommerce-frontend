import{CREATE_BRAND} from "../Constant"
import { DELETE_BRAND, GET_BRAND, UPDATE_BRAND } from "../Constant"

export  function CreateBrand(data) {
  return {
    type:CREATE_BRAND,
    payload:data
  }
}

export  function getBrand() {
  return {
    type:GET_BRAND,
    
  }
}

export  function updateBrand(data) {
  return {
    type:UPDATE_BRAND,
    payload:data
  }
}

export  function deleteBrand(data) {
  return {
    type:DELETE_BRAND,
    payload:data
  }
}