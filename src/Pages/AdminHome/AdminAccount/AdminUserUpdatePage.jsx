import React, { useEffect, useState } from 'react'
import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {  getUser, updateUser } from '../../../Redux/ActionCreators/UserActionCreators'
import { useDispatch, useSelector } from 'react-redux'
import formValidator from '../../../Validators/FormValidator'

export default function AdminUserUpdatePage() {
  let{id}=useParams({})
   let [data, setData] = useState({
      name: '',
      username: '',
      email: '',
      phone: '',
      role: '',
    })
  
    let [errorMessage, setErrorMessage] = useState({
      name: "",
      username: "",
      email: "",
      phone: "",
      password: ""
  
    })
   let [show, setShow] = useState(false)
  let navigate = useNavigate()

  let UserStateData = useSelector(state => state.UserStateData)
  let dispatch = useDispatch()

  function getInputData(e) {
    let { name, value } = e.target
    setData({ ...data, [name]: value })
    setErrorMessage({ ...errorMessage, [name]: formValidator(e) })
  }

  async function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMessage).find(x => x !== "")
    if (error)
      setShow(true)
    else {
      let item = UserStateData.find(x => x.id !== id && ( x.username.toLocaleLowerCase() === data.username.toLocaleLowerCase() || x.email.toLocaleLowerCase() === data.email.toLocaleLowerCase()))
      if (item) {
        setShow(true)
        setErrorMessage({
          ...error,
          username: item.username.toLocaleLowerCase() === data.username.toLocaleLowerCase() ? "username Already taken" : "",
          email: item.email.toLocaleLowerCase() === data.email.toLocaleLowerCase() ? "Email Already taken" : "",
        })
      }
      else {

        dispatch(updateUser({...data}))
        navigate('/admin/user')
      }
    }
  }
  useEffect(() => {
    (() => {
      dispatch(getUser())
      if(UserStateData.length){
        let item = UserStateData.find(x=> x.id === id)
        if(item)
          setData({...data, ...item})
        else
          navigate("/admin/user")
      }
    })()
  }, [UserStateData.length])

  return (
    <div>
      <div className='containser my-3'>
        <div className='row'>
          <div className='col-lg-3'>
                    <AdminSlidebar />
                  </div>
          <div className='col-lg-9'>
            <h5 className='bg-primary text-center text-light p-2'> Update your account <Link to="/admin/user"><i className='bi bi-arrow-left text-light fs-5 float-end'></i></Link></h5>
            <form onSubmit={postData}>
              <div className="row">
                <div className='col-lg-6 mb-3'>
                  <label>Name</label>
                  <input type="text" name="name" value={data.name} onChange={getInputData} placeholder='Enter Full name' className=
                    {`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                </div>
                <div className='col-lg-6 mb-3'>
                  <label>User Name</label>
                  <input type="text" name="username" value={data.username} onChange={getInputData} placeholder=' Enter User name' className=
                    {`form-control ${show && errorMessage.username ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.username ? <p className='text-danger'>{errorMessage.username}</p> : null}
                </div>
                <div className='col-lg-6 mb-3'>
                  <label>Phone</label>
                  <input type="text" name="phone"  value={data.phone} onChange={getInputData} placeholder='Enter Phone number' className=
                    {`form-control ${show && errorMessage.phone ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.phone ? <p className='text-danger'>{errorMessage.phone}</p> : null}
                </div>

                <div className='col-lg-6 mb-3'>
                  <label>Email</label>
                  <input type="email" name="email" value={data.email} onChange={getInputData} placeholder='Enter Email' className=
                    {`form-control ${show && errorMessage.email ? 'border-danger' : 'border-primary'}`} />
                  {show && errorMessage.email ? <p className='text-danger'>{errorMessage.email}</p> : null}
                </div>

        
                <div className='col-lg-6 mb-3'>
                  <label>Role</label>
                  <select name='role' value={data.role} onChange={getInputData} className='form-select border-primary'>
                    <option value='Admin'>Admin</option>
                    <option value='Super Admin'>Super Admin</option>
                  </select>
                </div>
                {/* <div className='col-lg-6 mb-3'>
                  <label>Status</label>
                  <select name='status' value={data.status?"1":"0"} onChange={getInputData} className='form-select border-primary'>
                    <option value='1'>Active</option>
                    <option value='0'>Inactive</option>
                  </select>
                </div> */}
                <div className='col-12'>
                  <button type="submit" className='btn btn-primary'>UPDATE</button>
                </div>
              </div>
            
            </form>
            
          </div>
        </div>
      </div>
    </div>
  )
}
