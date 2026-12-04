import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Profile from '../../Component/Users/Profile'
import Address from '../../Component/Users/Address'
import Wishlist from '../../Component/Users/Wishlist'
import Orders from '../../Component/Users/Orders'
import UpdateProfile from '../../Component/Users/UpdateProfile'

export default function ProfilePage() {
  let[option,setOption]=useState("Profile")
  let[searchParam]=useSearchParams()

  useEffect(()=>{
(()=>{setOption(searchParam.get("option")??"Profile")
  })()
  },[searchParam])

  return (
<div className='container my-3'>
      <div className='row'>
      <div className='col-lg-3'>
        <div className="list-group">
          <button type="button" className={`list-group-item list-group-item-action mb-1 ${option==="Profile"?'active':''}`} onClick={()=>setOption("Profile")}>Profile</button>
  <button type="button" className={`list-group-item list-group-item-action mb-1 ${option==="Update Profile"?'active':''}`}onClick={()=>setOption("Update Profile")}>Update Profile</button>
    <button type="button" className={`list-group-item list-group-item-action mb-1 ${option==="Address"?'active':''}`}onClick={()=>setOption("Address")}>Address</button>
      <button type="button" className={`list-group-item list-group-item-action mb-1 ${option==="Orders"?'active':''}`}onClick={()=>setOption("Orders")}>Orders</button>
        <button type="button" className={`list-group-item list-group-item-action mb-1 ${option==="Wishlist"?'active':''}`}onClick={()=>setOption("Wishlist")}>Wishlist</button>
          <Link to="/cart" className={`list-group-item list-group-item-action mb-1 ${option==="Cart"?'active':''}`}onClick={()=>setOption("Cart")}>Cart</Link>
          <Link to="/checkout" className={`list-group-item list-group-item-action mb-1 ${option==="Checkout"?'active':''}`}onClick={()=>setOption("")}>Checkout</Link>

        </div>
      </div>
      <div className='col-lg-9'>
        <div className={`${option==="Profile"?'d-block':'d-none'}`}>
          <h5 className='bg-primary text-center p-2 text-light'>Your profile</h5>
          <Profile option={option}/>
        </div>
        <div className={`${option==="Update Profile"?'d-block':'d-none'}`}>
          <h5 className='bg-primary text-center p-2 text-light'> Update your profile</h5>
        <UpdateProfile setOption={setOption}/>
        </div>
        <div className={`${option==="Address"?'d-block':'d-none'}`}>
          <h5 className='bg-primary text-center p-2 text-light'> Manage Your Address</h5>
        <Address/>
        </div>
        <div className={`${option==="Orders"?'d-block':'d-none'}`}>
        <Orders />
        </div>
        <div className={`${option==="Wishlist"?'d-block':'d-none'}`}>
        <Wishlist/>
        </div>
        
      </div>
      
    </div>
</div>
  )
}
