import React, { useEffect, useState } from 'react'
import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import formValidator from '../../../Validators/FormValidator'


import { getFeature,updateFeature } from '../../../Redux/ActionCreators/FeatureActionCreators'
import { useDispatch, useSelector } from 'react-redux'
export default function AdminFeatureUpdatePage() {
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

 let FeatureStateData =useSelector(state=>state.FeatureStateData)
  let dispatch=useDispatch()




  let navigate = useNavigate()



  
    function getInputData(e) {
      let { name, value } = e.target
  
      setData({ ...data, [name]: name === "status" ? (value === "1" ? true : false) : value })
      setErrorMassage({ ...errorMassage, [name]: formValidator(e) })
    }

   function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMassage).find(x => x !== "")
    if (error)
      setShow(true)
    else {
      let item = FeatureStateData.find(x =>x.id!==id && x.name ?.toLowerCase() === data.name ?.toLowerCase())

      if (item){
        setErrorMassage({ ...error, name: "Feature with this name exist" })
        setShow(true)}

      else {
     dispatch(updateFeature({...data}))
       
        navigate('/admin/feature')
      }
    }
  }
 useEffect(() => {
    ( () => {
    dispatch(getFeature())
    if(FeatureStateData.length){
      let item = FeatureStateData.find(x=>x.id===id)
      if(item)
        setData({...data,...item})
      else 
      navigate('/admin/feature')
    }

    })()

  }, [FeatureStateData.length])
  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light"> Update feature <Link to="/admin/feature"><i className='bi bi-arrow-left text-light fs-5 float-end'></i></Link></h5>
          <form onSubmit={postData}>
            <div className='row'>
              <div className='col-12 mb-3'>
                <label>Name</label>
                <input type="text" name="name" value={data.name} onChange={getInputData} placeholder='Feature Name'
                  className={`form-control ${show && errorMassage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.name ? <p className='text-danger'>{errorMassage.name}</p> : null}
              </div>

              <div className='col-12 mb-3'>
                <label>Short Description</label>
                <textarea  name="shortDescription" value={data.shortDescription} onChange={getInputData} placeholder='ShortDescription' row={3}
                  className={`form-control ${show && errorMassage.shortDescription ? 'border-danger' : 'border-primary'}`}></textarea>
                {show && errorMassage.shortDescription? <p className='text-danger'>{errorMassage.shortDescription}</p> : null}
              </div>

              <div className='col-lg-6 mb-3'>
                <label>Icon</label>
                <input type="text" name="icon" value={data.icon} onChange={getInputData} placeholder ="Icon tag eg. <i class='bi bi-list'"
                  className={`form-control ${show && errorMassage.icon ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.icon ? <p className='text-danger'>{errorMassage.icon}</p> : null}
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
