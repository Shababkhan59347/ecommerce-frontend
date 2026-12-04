import React from 'react'
import Cart from '../../Component/Users/Cart'

export default function CartPage() {
  return (
    <div className='container my-3'>
      <h4 className='bg-primary text-center p-2 text-light'>Your Cart</h4>
      <Cart title='Cart'/>
     
    </div>
  )
}
