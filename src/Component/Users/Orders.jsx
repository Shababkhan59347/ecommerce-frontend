import React, { useEffect,useState} from 'react'
import { getCheckout } from '../../Redux/ActionCreators/CheckoutActionCreators'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
export default function Orders() {
  let[orders,setOrders]=useState([])
  let CheckoutStateData =useSelector(state=>state.CheckoutStateData)
  let dispatch=useDispatch()

  useEffect(()=>{
    (()=>{
      dispatch(getCheckout())
      if(CheckoutStateData.length){
        setOrders(CheckoutStateData.filter(x=>x.user === localStorage.getItem("userid")))
      }    
      })()
  },[CheckoutStateData.length])

  return (
    <>
        <h4 className='bg-primary text-center p-2 text-light'>Your Orders</h4>

    {orders.length? 
    orders.map(item =>{
      return  <div className='mb-3 border-bottom border-primary border-5' key={item.id}>
      <div className='table-responsive'>
        <table className='table table-bordered'>
         <thead>
           <tr>
            <th>Order ID</th>
            <th>Order status</th>
            <th>Payment Mode</th>
            <th>Subtotal</th>
            <th>Shipping</th>
            <th>Total</th>
            <th>Date</th>
          </tr>
         </thead>
         <tbody>
           <tr>
            <td>{item.id}</td>
            <td>{item.orderStatus}</td>
            <td>{item.paymentMode}</td>
            <td>{item.subtotal}</td>
            <td>{item.shipping}</td>
            <td>{item.total}</td>
          <td>{new Date(item.date).toLocaleDateString()}</td>
          </tr>
         </tbody>
        </table>
      </div>
       <h5 className='text-center   border border-primary '> Products in this Order</h5>
        <div className='table-responsive'>
           <table className='table table-bordered'>
         <thead>
           <tr>
            <th>item</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Color</th>
            <th>Size</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
          </tr>
         </thead>
          <tbody>
         {item.products?.map((p,index)=>{
          return <tr key={index}>
            <td>
              <Link to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} target='_blank' rel='nonreferrer'>
             <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`}height={50} width={80} alt=''/>
              </Link>
            </td>
           
            <td>{p.name}</td>
            <td>{p.brand}</td>
            <td>{p.color}</td>
            <td>{p.size}</td>
            <td>&#8377;{p.finalPrice}</td>
            <td>{p.qty}</td>
            <td>&#8377;{p.total}</td>
          <td>{new Date(item.date).toLocaleDateString()}</td>
          <td><Link to={`/product/${p.product}`}className='btn btn-primary'>Buy Again</Link></td>
          <td>{item.orderStatus==="Delivered"}</td>
          </tr>
         })
         }
         </tbody>
         </table>
        </div>
       
    </div>
    }):
    <div className='text-center card p-5'>
      No order history found
      <Link to='/shop' className='btn btn-primary w-25 m-auto mt-3'>Shop Now</Link>
    </div>
  }
    </>
  )
}
