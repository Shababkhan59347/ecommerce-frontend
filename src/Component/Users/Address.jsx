import React, { useEffect, useState } from 'react'
import formValidator from '../../Validators/FormValidator'
 import { ToastContainer, toast } from 'react-toastify';//install tostify

let addressDataOptions={
   name: '',
    email: '',
    phone: '',
    address:'',
    pin: '',
    city: '',
    state: ''
}

let errorMessageOptions ={
    name: 'name field mandatory',
    email: ' email mandatory',
    phone: 'phone mandatory',
    address:'address mandatory',
    pin: 'pin mandatory',
    city: 'city mandatory',
    state: 'state mandatory'
  }

export default function Address() {
  let [addressData, setAddressData] = useState(addressDataOptions)

  let [errorMessage, setErrorMessage] = useState(errorMessageOptions)
  let [show, setShow] = useState(false)

  let [data, setData] = useState({})
  let [showModal, setShowModal] = useState(false)

  let [option, setOption] = useState()
  let[flag,setFlag]=useState(false)
 

  function getInputData(e) {
    let { name, value } = e.target
    setErrorMessage({ ...errorMessage, [name]: formValidator(e) })
    setAddressData({ ...addressData, [name]: value })
  }

  async function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMessage).find(x => x !== "")
    if (error) 
      setShow(true)
    else {
      if (option == 'Create')
        data.address = data.address ? data.address.concat([addressData]):[addressData]
      else
        data.address[addressData.index]={...addressData}
     let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`, {
       method:"PUT",
      headers: {
          "content-type": "application/json"
        },
        body:JSON.stringify({...data})
      })
      response=await response.json()
      toast(" Address record has been updated")
      setShowModal(false)
    
    }
    setAddressData(addressDataOptions)
    setErrorMessage(errorMessageOptions)
   
  }

  function createAddress(){
    setShowModal(true)
    setAddressData(addressDataOptions)
    setErrorMessage(errorMessageOptions)
    setShow(false)
    setOption('Create')
  }

   function updateAddress(index){
setShowModal(true)
    setAddressData({...data.address[index],index:index})
    setErrorMessage(errorMessageOptions)
    setShow(false)
    setOption('Update')
  }

 async  function deleteAddress(idx){
    if(window.confirm("Are you sure to delete  this address")){
       data.address= data.address.filter((x,index)=>idx !== index)

    let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`, {
       method:"PUT",
      headers: {
          "content-type": "application/json"
        },
        body:JSON.stringify({...data})
      })

      response=await response.json()
      setData({...response})
      toast('Address Record has been deleted')
    setFlag(!flag) 
    }
   }

  useEffect(() => {
    (async () => {
      let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`, {
        headers: {
          "content-type": "application/json"
        }
      })

      response = await response.json()
      setData({ ...response })
    })()
  }, [])
  return (
    <>
      <div className='mb-5'>
        <button className='btn btn-primary float-end' onClick={() =>createAddress()}>Add  New Address</button>
      </div>
      <div className='mt-5'>
       {data?.address?.map((item, index) => {
          return <div className='card p-3' key={index}>
             <p>{item.name}</p>
             <p>{item.phone},{item.email}</p>
             <p>{item.address}</p>
             <p>{item.pin},{item.city},{item.state}</p>

             <div className='btn-group position-absolute end-0'>
             <button className='btn btn-primary 'onClick={()=>updateAddress(index)}>edit</button>
             <button className='btn btn-danger'onClick={()=>deleteAddress(index)}>delete</button>
             </div>
          </div>
        })}
      </div>

      {/* <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
         Launch demo modal
         </button> */}

      <div className={`modal fade ${showModal ? 'show d-block' : 'show d-none'}`} id="exampleModal" tabIndex="-1"
        aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog" style={{ minWidth: '70vw' }}>

          <form onSubmit={postData}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="exampleModalLabel">{option} Address</h5>
                <button type="button" className="btn-close" onClick={() => { setShowModal(false) }}></button>
              </div>
              <div className="modal-body">
                <div className='row'>
                  <div className='col-lg-4 col-12 mb-3'>
                    <input type='text' name='name' onChange={getInputData} value={addressData.name} className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`}
                      placeholder='fullname' /> {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                  </div>

                  <div className='col-lg-4 col-12 mb-3'>
                    <input type='text' name='email' onChange={getInputData} value={addressData.email} className={`form-control ${show && errorMessage.email ? 'border-danger' : 'border-primary'}`}
                      placeholder='email address' /> {show && errorMessage.email ? <p className='text-danger'>{errorMessage.email}</p> : null}
                  </div>

                  <div className='col-lg-4 col-12 mb-3'>
                    <input type='number' name='phone' onChange={getInputData} value={addressData.phone} className={`form-control ${show && errorMessage.phone ? 'border-danger' : 'border-primary'}`}
                      placeholder='phone number' /> {show && errorMessage.phone ? <p className='text-danger'>{errorMessage.phone}</p> : null}
                  </div>

                  <div className='col-12 mb-3'>
                    <textarea name='address' onChange={getInputData} value={addressData.address} className={`form-control ${show && errorMessage.address ? 'border-danger' : 'border-primary'}`}
                      placeholder='Address'></textarea> {show && errorMessage.address ? <p className='text-danger'>{errorMessage.address}</p> : null}
                  </div>

                  <div className='col-lg-4 col-12 mb-3'>
                    <input type='number' name='pin' onChange={getInputData} value={addressData.pin} className={`form-control ${show && errorMessage.pin ? 'border-danger' : 'border-primary'}`}
                      placeholder='pin code' /> {show && errorMessage.pin ? <p className='text-danger'>{errorMessage.pin}</p> : null}
                  </div>

                  <div className='col-lg-4 col-12 mb-3'>
                    <input type='text' name='city' onChange={getInputData} value={addressData.city} className={`form-control ${show && errorMessage.city ? 'border-danger' : 'border-primary'}`}
                      placeholder='city name' /> {show && errorMessage.city ? <p className='text-danger'>{errorMessage.city}</p> : null}
                  </div>

                  <div className='col-lg-4 col-12 mb-3'>
                    <input type='text' name='state' onChange={getInputData} value={addressData.state} className={`form-control ${show && errorMessage.state ? 'border-danger' : 'border-primary'}`}
                      placeholder='state' /> {show && errorMessage.state ? <p className='text-danger'>{errorMessage.state}</p> : null}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-primary">{option}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer/>
    </>

  )
}
