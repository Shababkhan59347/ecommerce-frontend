import{CREATE_CONTACT_US} from "../Constant"
import { DELETE_CONTACT_US, GET_CONTACT_US, UPDATE_CONTACT_US } from "../Constant"

export  function CreateContactUs(data) {
  return {
    type:CREATE_CONTACT_US,
    payload:data
  }
}

export  function getContactUs() {
  return {
    type:GET_CONTACT_US,
    
  }
}

export  function updateContactUs(data) {
  return {
    type:UPDATE_CONTACT_US,
    payload:data
  }
}

export  function deleteContactUs(data) {
  return {
    type:DELETE_CONTACT_US,
    payload:data
  }
}