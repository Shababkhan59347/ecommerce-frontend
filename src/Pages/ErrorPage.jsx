import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ErrorPage() {
   let navigate =useNavigate()
   useEffect(()=>{
    setTimeout(()=>{
      if(localStorage.getItem('login') && window.location.pathname.includes('profile')){
        navigate(0)  //navigate (0) means reload page
      }
      else if(localStorage.getItem('login') && window.location.pathname ==='/admin' && localStorage.getItem('role') !=="buyer"){
        navigate(0)
      }
    },500) //here 34.54
   },[window.location.href])
  return (
    <div className='container my-3'>
      <div className='card p-5 text-center'>
        <h2>404 PAGE NOT FOUND</h2>
      </div>
    </div>

  )
}
