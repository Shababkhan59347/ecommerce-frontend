import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getCheckout, updateCheckout, } from '../../../Redux/ActionCreators/CheckoutActionCreators'
import { Link, useNavigate, useParams } from 'react-router-dom'

//install library in project => npm install datatables.net-dt
import DataTable from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';

import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'


export default function AdminCheckoutShowPage() {
  let { id } = useParams()
  let [data, setData] = useState({})
  let[flag,setFlag]=useState(false)

  let[orderCondition,setOrderCondition]=useState('')
  let[paymentCondition,setPaymentCondition]=useState('')

  let CheckoutStateData = useSelector(state => state.CheckoutStateData)
  let dispatch = useDispatch()
  let navigate = useNavigate()

  function updateRecord() {
    data.orderStatus = orderCondition
    data.paymentStatus =paymentCondition
    dispatch(updateCheckout({ ...data }))
    setFlag(!flag)
  }

  useEffect(() => {
    (() => {
      dispatch(getCheckout())
      if (CheckoutStateData.length) {
        let item = CheckoutStateData.find(x => x.id === id)
        if (item) {
          setData({ ...item })
          setOrderCondition(item.orderStatus)
          setPaymentCondition(item.paymentStatus)
        }
        else
          navigate("/admin/checkout")
      }


    })()

  }, [CheckoutStateData.length])

  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
       
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light">Checkout Qurery <Link to="/admin/brand/create"><i className='bi bi-plus text-light fs-5 float-end'></i></Link></h5>

          <div className="table">
            <table className='table'>
              <tbody>
                <tr>
                  <th>ID</th>
                  <td>{data.id}</td>
                </tr>

                <tr>
                  <th>Buyer</th>
                  <td>{data.deliveryAddress?.name}</td>
                </tr>

                <tr>
                  <th>Order Status</th>
                  <td>{data.orderStatus}
                    {data.orderStatus !=='Delivered'?
                    <select className='mt-1 form-select border-primary' onChange={(e)=>setOrderCondition(e.target.value)}>
                      <option>order has been packed</option>
                      <option>order has been shipped</option>
                      <option>order has been returned</option>
                      <option>Delivered</option>
                    </select>:null}
                  </td>
                </tr>

                <tr>
                  <th>payment Mode</th>
                  <td>{data.paymentMode}</td>
                </tr>

                <tr>
                  <th>Payment Status</th>
                  <td>{data.paymentStatus}
                     {data.paymentStatus !=='Done'?
                    <select className='mt-1 form-select border-primary' value={data.paymentStatus} onChange={(e)=>setPaymentCondition(e.target.value)}>
                      <option>Done</option>
                      <option>Pending</option>
                  </select>:null}
                  </td>
                 </tr>

                   <tr>
                     <th>Subtotal</th>
                     <td>{data.subtotal}</td>
                    </tr>

                  <tr>
                     <th>Shipping charge</th>
                     <td>{data.shipping}</td>
                    </tr>

                  <tr>
                  <th>Total Amount</th>
                  <td>{data.total}</td>
                </tr>

                <tr>
                  <th>Date</th>
                  <td>{new Date(data.date).toLocaleDateString()}</td>
                </tr>

                <tr>
                  <td colSpan={2}>
                    {data.orderStatus !=='Delivered' || data.paymentStatus ==='Pending'?
                    <button className='btn btn-primary w-100' onClick={updateRecord}>Update</button>:null}
                  </td>
                </tr>
             </tbody>
            </table>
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
                  {data.products?.map((p, index) => {
                    return <tr key={index}>
                      <td>
                        <Link to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} target='_blank' rel='nonreferrer'>
                          <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} height={50} width={80} alt='' />
                        </Link>
                      </td>
                      <td>{p.name}</td>
                      <td>{p.brand}</td>
                      <td>{p.color}</td>
                      <td>{p.size}</td>
                      <td>&#8377;{p.finalPrice}</td>
                      <td>{p.qty}</td>
                      <td>&#8377;{p.total}</td>
                     </tr>
                  })
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

