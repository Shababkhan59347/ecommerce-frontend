import React, { use, useEffect } from 'react'
import AdminSlidebar from '../../Component/Admin/AdminSlidebar'
import { useState } from 'react'

export default function AdminHomePage() {
  let[data,setData]=useState({})

  useEffect(()=>{
    (async()=>{
      let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user/${localStorage.getItem("userid")}`, {
            headers: {
                "content-type": "application/json"
            }
        })

        response = await response.json()
        setData({...response})
    })()
  },[])
  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar/>
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light">Admin Home</h5>
          <table className='table table-boardered'>
            <tbody>
              <tr>
                <th>Name</th>
                <td>{data.name}</td>
              </tr>
              <tr>
                <th>User Name</th>
                <td>{data.username}</td>
              </tr>
             <tr>
                <th>Email</th>
                <td>{data.email}</td>
              </tr>
              <tr>
                <th>Phone</th>
                <td>{data.phone}</td>
              </tr>
              <tr>
                <th>Role</th>
                <td>{data.role}</td>
              </tr>
            </tbody>
          </table> 
          </div>
      
      </div>
    </div>
  )
}
