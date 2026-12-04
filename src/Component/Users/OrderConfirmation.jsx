import React from 'react'
import { Link } from 'react-router-dom'

export default function OrderConfirmationpage() {
  return (
    <div className='container my-3'>
      <div className='card p-5 text-center'>
        <h1>Thankyou</h1>
        <h2>Your odeer has been placed</h2>
        <h3>You can Track your order in profile page </h3>
        <Link to='/shop' className='btn btn-primary w-25 m-auto mt-2'>Shop</Link>
        <Link to='/orders'className='btn btn-primary w-25 m-auto mt-2'>Track order</Link>
      </div>
    </div>
  )
}
