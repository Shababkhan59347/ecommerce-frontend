import{CREATE_TESTIMONIAL} from "../Constant"
import { DELETE_TESTIMONIAL, GET_TESTIMONIAL, UPDATE_TESTIMONIAL } from "../Constant"

export  function CreateTestimonial(data) {
  return {
    type:CREATE_TESTIMONIAL,
    payload:data
  }
}

export  function getTestimonial() {
  return {
    type:GET_TESTIMONIAL,
    
  }
}

export  function updateTestimonial(data) {
  return {
    type:UPDATE_TESTIMONIAL,
    payload:data
  }
}

export  function deleteTestimonial(data) {
  return {
    type:DELETE_TESTIMONIAL,
    payload:data
  }
}