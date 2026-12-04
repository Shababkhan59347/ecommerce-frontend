import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'

import {getCart,deleteCart } from '../../Redux/ActionCreators/CartActionCreators'
import {getCheckout,deleteCheckout, CreateCheckout } from '../../Redux/ActionCreators/CheckoutActionCreators'
import { getProduct, updateProduct } from '../../Redux/ActionCreators/ProductActionCreators '


export default function Cart({title,selected}) {
  let [data, setData] = useState([])
  let [subtotal, setSubtotal] = useState(0)
  let [shipping, setShipping] = useState(0)
  let [total, setTotal] = useState(0)

  let CartStateData = useSelector(state => state.CartStateData)
  let ProductStateData = useSelector(state => state.ProductStateData)
  let dispatch = useDispatch()
   let navigate=useNavigate()

  function deleteRecord(id) {
    if (window.confirm("Are you sure to delete that record"))
      dispatch(deleteCart({ id: id }))
    setData(data.filter(x => x.id !== id))
  }

  // function updateRecord(id,option){
  //   let item=data.find(x=>x.id==id)
  //   let index=data.findIndex(x=>x.id===id)

   //let navigate= useNavigate()
  //   if((option='dec' && item.qty===1)||(option='inc' && item.qty === item.stockQuantity))
  //     return
  //   else if(option ==='dec'){
  //     item['qty']===item['qty']-1 
  //     item['total'] ==item['total']-item['basePrice']
  //   }
  //    else{
      
  //     item['qty']===item.qty+1 
  //     console.log(item.qty)
  //     console.log(item)
  //     item['total'] ==item['total']+item['basePrice']
     
  //   }
  //   data[index]={...item}
  //   calculate(data)
  // }
  
  function placeholder(){
 let item={
  user:localStorage.getItem("userid"),
  orderStatus:"Order has been placed",
  paymentMode:selected.paymentMode,
  paymentStatus:"Pending",
  deliveryAddress:selected.deliveryAddress,
  subtotal:subtotal,
  shipping:shipping,
  total:total,
  date:new Date(),
  products:data
 }

 dispatch(CreateCheckout(item))

 data.forEach(x=>{
  let product= ProductStateData.find(p=>p.id===x.product)
  product.stockQuantity=product.stockQuantity-x.qty
 product.stock=product.stockQuantity===0?false:true
 dispatch(updateProduct({...product}))

 dispatch(deleteCart({id: x.id}))
})
 navigate('/oder-confirmation')
  }

  function calculate(data) {
    let sum = 0 
    data.forEach(x => sum = sum +x.total)
    if (sum > 0 && sum < 1000) {
      setShipping(150)
      setTotal( sum + 150)
    }
    else {
      setShipping(0)
      setTotal(sum)
    }
    setSubtotal(sum)
  }

  useEffect(() => {
    (() => {
      dispatch(getCart())
      if (CartStateData.length) {
        let data = CartStateData.filter(x => x.user === localStorage.getItem("userid"))
        setData(data)
        calculate(data)
      }
    })()
  }, [CartStateData.length])

    useEffect(() => {
    (() => {
      dispatch(getProduct())
    
    })()
  }, [ProductStateData.length])

  return (
    <div>
      
      {data.length ?
        <>
          <div className='table-responsive'>
            <table className='table table-bordered'>
              <thead>
                <tr>
                 {title === 'Cart'?<th>Pic</th>:null} 
                  <th>Name</th>
                  {title === 'Cart'?<th>Brand</th>:null}
                  <th>color</th>
                  <th>Size</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  {title === 'Cart'?<th></th>:null}
                 {title === 'Cart'?<th></th>:null}
                </tr>
              </thead>
            
              <tbody>
                {data.map((item) => {
                  return <tr key={item.id}>
                    {title ==='Cart'?<th>
                      <Link to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`} target='_blank' rel='nonreferrer'>
                        <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`} height={50} width={80} alt="" /></Link>
                    </th>:null}
                    <th>{item.name}</th>
                    {title ==='Cart'?<th>{item.brand}</th>:null}
                    <th>{item.color}</th>
                     <th>{item.size}</th>
                    <th>&#8377;{item.finalPrice}</th>
                    {/* {title==='Cart'?<th>
                      <div className='btn-group'>
                        <button className='btn btn-primary' onClick={()=>updateRecord(item.id,'dec')}><i className='bi bi-dash'></i></button>
                        {item.qty}
                        <button className='btn btn-primary'onClick={()=>updateRecord(item.id,'inc')}><i className='bi bi-plus'></i></button>
                      </div>
                    </th>:<th>{item.qty}</th>} */}
                    <th>{item.qty}</th>
                    <th>{item.total}</th>
                    {title==='Cart'?<th><Link to={`/product/${item.product}`} className='btn btn-primary'><i className='bi bi-cart'></i></Link></th>:null}
                    {title==='Cart'?<th><button className='btn btn-danger' onClick={() => deleteRecord(item.id)}><i className='bi bi-trash'></i></button></th>:null}
                  </tr>
                })}
              </tbody>
            </table>
          </div>

          <div className='row'>
          <div className='col-lg-6'></div>

            <div className={`${title==='Cart'?'col-lg-6':'col-lg-12'}`}>
              <table className='table'>
                <tbody>
                  <tr>
                    <th>Subtotal Amount</th>
                    <td>&#8377;{subtotal}</td>
                  </tr>
                   <tr>
                    <th>Shipping Amount</th>
                    <td>&#8377;{shipping}</td>
                  </tr>
                   <tr>
                    <th>Total Amount</th>
                    <td>&#8377;{total}</td>
                  </tr>
                  <tr>
                    <td colSpan={2}>
                      {title ==='Cart'?<Link to='/checkout' className='btn btn-primary'>Proceed to checkout</Link>
                      :
                   <button className='btn btn-primary w-100' onClick={placeholder}>place order</button>}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>
        </>
        :
        <div className='card p-5 text-center'>
          <h3>oops</h3>
          <h4>No item in cart</h4>
          <Link to="/shop" className="btn btn-primary w-25 m-auto">Show now</Link>
        </div>
      }

    </div>
  )
}

