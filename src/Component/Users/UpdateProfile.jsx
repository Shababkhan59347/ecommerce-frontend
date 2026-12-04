import React, { useEffect, useState } from 'react'
import formValidator from '../../Validators/FormValidator'

export default function UpdateProfile({setOption}) {
       let [data, setData] = useState({ name: "",
        username: "",
        email: "",
        phone: "",})

    let [errorMessage, setErrorMessage] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        
    })

    let [show, setShow] = useState(false)
   

    function getInputData(e) {
        let { name, value } = e.target
        setData({ ...data, [name]: value })
        setErrorMessage({ ...errorMessage, [name]: formValidator(e) })
    }

    async function postData(e) {
        e.preventDefault()
        let error=Object.values(errorMessage).find(x=>x!=="")
        if(error)
            setShow(true)
        else{
            let response= await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user`)
            response = await response.json()

            let item=response.find(x=>x.id!== data.id && (x.username.toLocaleLowerCase()===data.username.toLocaleLowerCase()||x.email.toLocaleLowerCase()===data.email.toLocaleLowerCase()))
            if(item){
                setShow(true)
                setErrorMessage({...error,
                    username:item.username.toLocaleLowerCase()===data.username.toLocaleLowerCase()?"username Already taken":"",
                     email:item.email.toLocaleLowerCase()===data.email.toLocaleLowerCase()?"Email Already taken":"",
                })
             }
             else{
               let response =await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`,{
                method:'PUT',
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({...data})
               })
               response=await response.json()
               if(response){
               setOption("Profile")
               }else
                alert("something went wrong")
             }
        }
    }
        
          useEffect(()=>{
            (async()=>{
              let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`, {
                    headers: {
                        "content-type": "application/json"
                    }
                })
        
                response = await response.json()
                setData({...data,...response})
            })()
          },[])
  return (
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
                                <input type="text" name="username"value={data.username} onChange={getInputData} placeholder=' Enter User name' className=
                                    {`form-control ${show && errorMessage.username ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.username ? <p className='text-danger'>{errorMessage.username}</p> : null}
                            </div>
                            <div className='col-lg-6 mb-3'>
                                <label>Phone</label>
                                <input type="text" name="phone"value={data.phone} onChange={getInputData} placeholder='Enter Phone number' className=
                                    {`form-control ${show && errorMessage.phone ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.phone ? <p className='text-danger'>{errorMessage.phone}</p> : null}
                            </div>

                            <div className='col-lg-6 mb-3'>
                                <label>Email</label>
                                <input type="email" name="email"value={data.email} onChange={getInputData} placeholder='Enter Email' className=
                                    {`form-control ${show && errorMessage.email ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.email ? <p className='text-danger'>{errorMessage.email}</p> : null}
                            </div>

                           
                             <div className='col-12'>
                                <button type="submit" className='btn btn-primary'> UPDATE</button>
                             </div>
                        </div>
                        </form>
     
  )
}
