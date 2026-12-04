import React, { useEffect, useState } from 'react'
import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import formValidator from '../../../Validators/FormValidator'

import { getFaq, updateFaq } from '../../../Redux/ActionCreators/FaqActionCreators '
import { useDispatch, useSelector } from 'react-redux'

export default function AdminFaqUpdatePage() {
    let{id}=useParams()

  let [data, setData] = useState(
    {
      name: '',
      pic: '',
      status: 'true'
    })

  let [errorMassage, setErrorMassage] = useState({
    name: '',
    pic: ''
  })
    let [show, setShow] = useState(false)

 let FaqStateData =useSelector(state=>state.FaqStateData)
  let dispatch=useDispatch()




  let navigate = useNavigate()



  function getInputData(e) {
      let{name,value} = e.target
       
   
       setData({ ...data, [name]: name === "status" ? (value === "1" ? true : false) : value })
       setErrorMassage({ ...errorMassage, [name]:formValidator(e) })
  }

   function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMassage).find(x => x !== "")
    if (error)
      setShow(true)
    else {
      let item = FaqStateData.find(x =>x.id!==id && x.question ?.toLowerCase() === data.question ?.toLowerCase())

      if (item){
        setErrorMassage({ ...error, name: "Faq with this name exist" })
        setShow(true)}

      else {
     dispatch(updateFaq({...data}))
        // let formData= new formData
        // formData.append("id",data.id)
        // formData.append("name",data.name)
        // formData.append("pic",data.pic)
        // formData.append("status",data.status)
        // dispatch(CreateFaq(formData))
        navigate('/admin/faq')
      }
    }
  }
 useEffect(() => {
    ( () => {
    dispatch(getFaq())
    if(FaqStateData.length){
      let item = FaqStateData.find(x=>x.id===id)
      if(item)
        setData({...data,...item})
      else 
      navigate('/admin/faq')
    }

    })()

  }, [FaqStateData.length])
  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light"> Update Faq <Link to="/admin/faq"><i className='bi bi-arrow-left text-light fs-5 float-end'></i></Link></h5>
          <form onSubmit={postData}>
            <div className='row'>
             
             <div className='col-12 mb-3'>
                <label>Question</label>
                <input type="text" name="question" value ={data.question} onChange={getInputData} placeholder='Question'
                  className={`form-control ${show && errorMassage.question ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.question ? <p className='text-danger'>{errorMassage.question}</p> : null}
              </div>

              <div className='col-12 mb-3'>
                <label>Answer</label>
                <textarea  name="answer" value={data.answer} onChange={getInputData} placeholder='Answer' row={3}
                  className={`form-control ${show && errorMassage.answer ? 'border-danger' : 'border-primary'}`}></textarea>
                {show && errorMassage.answer? <p className='text-danger'>{errorMassage.answer}</p> : null}
              </div>

              
             <div className='col-12 mb-3'>
                <label>Message</label>
                <textarea  name="message"value={data.message} onChange={getInputData} placeholder='Massage' row={3}
                  className={`form-control ${show && errorMassage.message ? 'border-danger' : 'border-primary'}`}></textarea>
                {show && errorMassage.message? <p className='text-danger'>{errorMassage.message}</p> : null}
              </div>


              <div className='col-lg-6 mb-3'>
                <label>Status</label>
                <select name='status' onChange={getInputData} value={data.status?"1":"0"} className='form-select border-primary'>
                  <option value='1'>Active</option>
                  <option value='0'>Inactive</option>
                </select>
              </div>
            </div>
            <div className='col-lg-12'>
              <button type='submit' className='btn btn-primary w-100'>Update </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
