import React, { useEffect, useState } from 'react'
import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { Link, useNavigate } from 'react-router-dom'

import formValidator from '../../../Validators/FormValidator'
import ImageValidator from '../../../Validators/ImageValidator'
import { getMaincategory,CreateMaincategory } from '../../../Redux/ActionCreators/MaincategoryActionCreators'
import { useDispatch, useSelector } from 'react-redux'

export default function AdminMainCreatePage() {

  let [data, setData] = useState(
    {
      name: '',
      pic: '',
      status: 'true'
    })

  let [errorMassage, setErrorMassage] = useState({
    name: 'name is mandatory',
    pic: 'pic is mandatory'
  })
    let [show, setShow] = useState(false)

  let MaincategoryStateData =useSelector(state=>state.MaincategoryStateData)
  let dispatch=useDispatch()

 let navigate = useNavigate()



  function getInputData(e) {
    let name = e.target.name
    let value = name === 'pic' ? "maincategory/" + e.target.files[0].name : e.target.value
    //let value = name ==='pic' ? e.target.files[0] : e.target.value      // for real backend


    setData({ ...data, [name]: name === "status" ? (value === "1" ? true : false) : value })
    setErrorMassage({ ...errorMassage, [name]: name === "pic" ? ImageValidator(e) : formValidator(e) })
  }

  async function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMassage).find(x => x !== "")
    if (error)
      setShow(true)
    else {
      let item = MaincategoryStateData.find(x => x.name ?.toLowerCase() === data.name ?.toLowerCase())

      if (item){
        setErrorMassage({ ...error, name: "Maincategory with this name exist" })
        setShow(true)}

      else {
        dispatch(CreateMaincategory({...data}))

        // let formData= new formData
        // formData.append("name",data.name)
        // formData.append("pic",data.pic)
        // formData.append("status",data.status)
        // dispatch(CreateMaincategory(formData))
        navigate('/admin/maincategory')
      }
    }
  }

  useEffect(() => {
    ( () => {
    dispatch(getMaincategory())

    })()

  }, [MaincategoryStateData.length])
  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light"> Create MainCategory <Link to="/admin/maincategory"><i className='bi bi-arrow-left text-light fs-5 float-end'></i></Link></h5>
          <form onSubmit={postData}>
            <div className='row'>
              <div className='col-12 mb-3'>
                <label>Name</label>
                <input type="text" name="name" onChange={getInputData} placeholder='Maincategory Name'
                  className={`form-control ${show && errorMassage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.name ? <p className='text-danger'>{errorMassage.name}</p> : null}
              </div>

              <div className='col-lg-6 mb-3'>
                <label>Pic</label>
                <input type="file" name="pic" onChange={getInputData}
                  className={`form-control ${show && errorMassage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.name ? <p className='text-danger'>{errorMassage.pic}</p> : null}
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
