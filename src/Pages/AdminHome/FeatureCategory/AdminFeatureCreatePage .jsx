import React, { useEffect, useState } from 'react'
import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { Link, useNavigate } from 'react-router-dom'

import formValidator from '../../../Validators/FormValidator'

import { getFeature, CreateFeature } from '../../../Redux/ActionCreators/FeatureActionCreators'
import { useDispatch, useSelector } from 'react-redux'

export default function AdminFeatureCreatePage() {

  let [data, setData] = useState(
    {
      name: '',
      icon: '',
      shortDescription: '',
      status: 'true'
    })

  let [errorMassage, setErrorMassage] = useState({
    name: 'name is mandatory',
    icon: 'icon is mandatory',
    shortDescription: 'shortDescription is mandatory'
  })
  let [show, setShow] = useState(false)

  let FeatureStateData = useSelector(state => state.FeatureStateData)
  let dispatch = useDispatch()

  let navigate = useNavigate()



  function getInputData(e) {
    let { name, value } = e.target

    setData({ ...data, [name]: name === "status" ? (value === "1" ? true : false) : value })
    setErrorMassage({ ...errorMassage, [name]: formValidator(e) })
  }

  async function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMassage).find(x => x !== "")
    if (error)
      setShow(true)
    else {
      let item = FeatureStateData.find(x => x.name?.toLowerCase() === data.name?.toLowerCase())

      if (item) {
        setErrorMassage({ ...error, name: "Feature with this name exist" })
        setShow(true)
      }

      else {
        dispatch(CreateFeature({ ...data }))

        // let formData= new formData
        // formData.append("name",data.name)
        // formData.append("pic",data.pic)
        // formData.append("status",data.status)
        // dispatch(CreateFeature(formData))
        navigate('/admin/feature')
      }
    }
  }

  useEffect(() => {
    (() => {
      dispatch(getFeature())

    })()

  }, [FeatureStateData.length])
  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light"> Create FeatureCategory <Link to="/admin/feature"><i className='bi bi-arrow-left text-light fs-5 float-end'></i></Link></h5>
          <form onSubmit={postData}>
            <div className='row'>
              <div className='col-12 mb-3'>
                <label>Name</label>
                <input type="text" name="name" onChange={getInputData} placeholder='Feature Name'
                  className={`form-control ${show && errorMassage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.name ? <p className='text-danger'>{errorMassage.name}</p> : null}
              </div>

              <div className='col-12 mb-3'>
                <label>Short Description</label>
                <textarea  name="shortDescription" onChange={getInputData} placeholder='ShortDescription' row={3}
                  className={`form-control ${show && errorMassage.shortDescription ? 'border-danger' : 'border-primary'}`}></textarea>
                {show && errorMassage.shortDescription? <p className='text-danger'>{errorMassage.shortDescription}</p> : null}
              </div>

              <div className='col-lg-6 mb-3'>
                <label>Icon</label>
                <input type="text" name="icon" onChange={getInputData} placeholder ="Icon tag eg. <i class='bi bi-list'"
                  className={`form-control ${show && errorMassage.icon ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.icon ? <p className='text-danger'>{errorMassage.icon}</p> : null}
              </div>

              <div className='col-lg-6 mb-3'>
                <label>Status</label>
                <select name='status' onChange={getInputData} className='form-select border-primary'>
                  <option value='1'>Active</option>
                  <option value='0'>Inactive</option>
                </select>
              </div>
            </div>
            <div className='col-lg-12'>
              <button type='submit' className='btn btn-primary w-100'>create </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
