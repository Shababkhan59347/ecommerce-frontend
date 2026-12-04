import React from 'react'
import { Link } from 'react-router-dom'

export default function SingleProduct({item}) {
  return (
    <div>
   
      {/* <div className="col-xl-4 col-lg-6"> */}
      <div className="bg-light rounded overflow-hidden">
        <img className="img-fluid w-100" src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic[0]}`} style={{height:300}} alt="" />
        <div className="p-4">
          <Link className="h4 d-block mb-3 text-center"to={`/product/${item.id}`}>{item.name}</Link>
          <p className="m-0 text-center"><del>&#8377;{item.basePrice}</del> <sup>{item.discount}%Off</sup></p>
          <h5 className="m-0 text-center">&#8377;{item.finalPrice}</h5>
        </div>
        <div className="d-flex justify-content-between border-top p-4">
         <p>{item.brand}</p>
         <p>{item.stockQuantity} Left in stock</p>
        </div>
        <Link className='btn btn-primary w-100'to={`/product/${item.id}`}>Add to cart</Link>
      </div>

    </div>
    // </div>

  )
}
