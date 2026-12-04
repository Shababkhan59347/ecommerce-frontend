import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { deleteWishlist, getWishlist } from '../../Redux/ActionCreators/WishlistActionCreators'



export default function Wishlist() {
  let[data,setData]=useState([])

  let WishlistStateData= useSelector(state=>state.WishlistStateData)
  let dispatch=useDispatch()

  function deleteRecord(id){
       if(window.confirm("Are you sure to delete that record"))
        dispatch(deleteWishlist({id:id}))
      setData(data.filter(x=>x.id !== id))
  }

  useEffect(()=>{
    (()=>{
      dispatch(getWishlist())
      if(WishlistStateData.length){
        setData(WishlistStateData.filter(x=>x.user === localStorage.getItem("userid")))
      }
    })()
  },[WishlistStateData.length])
  return (
    <div>
    <h4 className='bg-primary text-center p-2 text-light'>Your Wishlist</h4>
    { data.length?
     <table className='table table-bordered'>
      <thead>
         <tr>
          <th>Pic</th>
          <th>Name</th>
          <th>Brand</th>
          <th>Color</th>
          <th>Price</th>
          <th>StockQuantity</th>
          <th></th>
          <th></th>
         </tr>
      </thead>
      <tbody>
        {data.map((item)=>{
        return <tr key={item.id}>
          <th>
            <Link to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`} target='_blank' rel='nonreferrer'>
            <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`} height={50} width={80} alt=""/></Link>
          </th>
          <th>{item.name}</th>
          <th>{item.brand}</th>
          <th>{item.color.join(", ")}</th>
          <th>&#8377;{item.finalPrice}</th>
          <th>{item.stockQuantity}</th>
          <th><Link to={`/product/${item.product}`} className='btn btn-primary'><i className='bi bi-cart'></i></Link></th>
          <th><button className='btn btn-danger'onClick={()=>deleteRecord(item.id)}><i className='bi bi-trash'></i></button></th>
        </tr>
      })}
      </tbody>
     </table>
      :
     <div className='card p-5 text-center'>
      <h3>oops</h3>
      <h4>No item in wishlist</h4>
   <Link to="/shop" className="btn btn-primary w-25 m-auto">Show now</Link>
     </div>}

    </div>
  )
}
