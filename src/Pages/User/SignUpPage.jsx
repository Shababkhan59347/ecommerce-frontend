import React, { useState } from 'react'
import formValidator from '../../Validators/FormValidator'
import { Link, useNavigate } from 'react-router-dom'

export default function SignUpPage() {
    let [data, setData] = useState({
        name: '',
        username: '',
        email: '',
        phone: '',
        password: '',
        cpassword: '',
    })

    let [errorMessage, setErrorMessage] = useState({
        name: "name mandetory",
        username: "username mandatory",
        email: "email mandatory",
        phone: "phone mandatory",
        password: "password mandatory"

    })

    let [show, setShow] = useState(false)
    let navigate=useNavigate()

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

            if(data.password!==data.cpassword){
                setErrorMessage({
                    ...errorMessage,
                    password:"password and confirm password doent matched"
                })
            setShow(true)
            return
            } 

            let item=response.find(x=>x.username.toLocaleLowerCase()===data.username.toLocaleLowerCase()||x.email.toLocaleLowerCase()===data.email.toLocaleLowerCase())
            if(item){
                setShow(true)
                setErrorMessage({...error,
                    username:item.username.toLocaleLowerCase()===data.username.toLocaleLowerCase()?"username Already taken":"",
                     email:item.email.toLocaleLowerCase()===data.email.toLocaleLowerCase()?"Email Already taken":"",
                })
             }
             else{
               let response =await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user`,{
                method:'POST',
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({
                    name:data.name,
                    username:data.username,
                    email:data.email,
                    phone:data.phone,
                    password:data.password,
                    role:"Buyer",
                    status:true
                })
               })
               response=await response.json()
               if(response){
                navigate("/login")
               }else
                alert("something went wrong")
             }
        }
    }
    return (
        <div>
            <div className='containser my-3'>
                <div className='row'>
                    <div className='col-lg-8 col-md-10 col-sm-11 m-auto'>
                        <h5 className='bg-primary text-center text-light p-2'> Create your free account</h5>
                        <form onSubmit={postData}>
                           <div className="row">
                             <div className='col-lg-6 mb-3'>
                                <label>Name</label>
                                <input type="text" name="name" onChange={getInputData} placeholder='Enter Full name' className=
                                    {`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                            </div>
                            <div className='col-lg-6 mb-3'>
                                <label>User Name</label>
                                <input type="text" name="username" onChange={getInputData} placeholder=' Enter User name' className=
                                    {`form-control ${show && errorMessage.username ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.username ? <p className='text-danger'>{errorMessage.username}</p> : null}
                            </div>
                            <div className='col-lg-6 mb-3'>
                                <label>Phone</label>
                                <input type="text" name="phone" onChange={getInputData} placeholder='Enter Phone number' className=
                                    {`form-control ${show && errorMessage.phone ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.phone ? <p className='text-danger'>{errorMessage.phone}</p> : null}
                            </div>

                            <div className='col-lg-6 mb-3'>
                                <label>Email</label>
                                <input type="email" name="email" onChange={getInputData} placeholder='Enter Email' className=
                                    {`form-control ${show && errorMessage.email ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.email ? <p className='text-danger'>{errorMessage.email}</p> : null}
                            </div>

                            <div className='col-lg-6 mb-3'>
                                <label>Password</label>
                                <input type="password" name="password" onChange={getInputData} placeholder=' Enter password' className=
                                    {`form-control ${show && errorMessage.password ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.password ? <p className='text-danger'>{errorMessage.password}</p> : null}
                            </div>

                             <div className='col-lg-6 mb-3'>
                                <label> confirm Password</label>
                                <input type="password" name="cpassword"  onChange={getInputData} placeholder=' confirm password' className=
                                    {`form-control ${show && errorMessage.password ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.password ? <p className='text-danger'>{errorMessage.password}</p> : null}
                            </div>
                             <div className='col-12'>
                                <button type="submit" className='btn btn-primary'>Sign UP</button>
                             </div>
                        </div>
                        </form>
                        <Link to="/login">Already have an account?login</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
