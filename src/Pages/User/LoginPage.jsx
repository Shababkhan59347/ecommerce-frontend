import React, { useState } from 'react'
import formValidator from '../../Validators/FormValidator'
import { Link, useNavigate } from 'react-router-dom'

export default function LoginPage() {
    let [data, setData] = useState({

        username: '',
        password: '',

    })

    let [errorMessage, setErrorMessage] = useState("")

    let navigate = useNavigate()

    function getInputData(e) {
        let { name, value } = e.target
        setData({ ...data, [name]: value })

    }

    async function postData(e) {
        e.preventDefault()

        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user`, {
            headers: {
                "content-type": "application/json"
            }
        })

        response = await response.json()
        let item = response.find(x => x.username === data.username || x.email === data.username)
        if (item && item.password === data.password) {
            if (item.status === false)
                setErrorMessage("your account has been blocked")
            else{
                localStorage.setItem("login",true)
                localStorage.setItem("userid",item.id)
                 localStorage.setItem("name",item.name)
                  localStorage.setItem("role",item.role)
                  if(item.role==="Buyer")
                    navigate("/profile")
                else 
                    navigate("/admin")
            }
        }else
            setErrorMessage("Invalid username or password")
    }
    return (
        <div>
            <div className='containser my-3'>
                <div className='row'>
                    <div className='col-lg-8 col-md-10 col-sm-11 m-auto'>
                        <h5 className='bg-primary text-center text-light p-2'> Login to your free account</h5>
                        <form onSubmit={postData}>
                            <div className="row">

                                <div className='col-lg-12 mb-3'>
                                    <label>User Name</label>
                                    <input type="text" name="username" onChange={getInputData} placeholder=' Enter User name or email' className=
                                        {`form-control ${errorMessage.username ? 'border-danger' : 'border-primary'}`} />
                                    {errorMessage.username ? <p className='text-danger'>{errorMessage.username}</p> : null}
                                </div>
                                <div className='col-lg-12 mb-3'>
                                    <label>Password</label>
                                    <input type="password" name="password" onChange={getInputData} placeholder=' Enter password' className=
                                        {`form-control ${errorMessage ? 'border-danger' : 'border-primary'}`} />

                                </div>

                                <div className='col-12'>
                                    <button type="submit" className='btn btn-primary'>LogIn</button>
                                </div>
                            </div>
                        </form>
                        <div className='d-flex justify-content-between'>
                            <Link to="!#">Forget password</Link>
                            <Link to="/signup">create new account</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
