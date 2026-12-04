import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getCheckout,updateCheckout } from '../../../Redux/ActionCreators/CheckoutActionCreators'
import { Link } from 'react-router-dom'

//install library in project => npm install datatables.net-dt
import DataTable from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';

import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'


export default function AdminCheckoutPage() {
  let [data, setData] = useState([])

  let CheckoutStateData=useSelector(state=>state.CheckoutStateData)
  let dispatch=useDispatch()

  useEffect(() => {
    let time = ( () => {
      dispatch(getCheckout())
     if(CheckoutStateData.length)
      setData(CheckoutStateData)
    else
      setData([])
      
      let time = setTimeout(()=>{
         new DataTable('#myTable');
      },500)
    return time
    
    })()
  return ()=> clearTimeout(time)
  }, [CheckoutStateData.length])

  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light">Checkout <Link to="/admin/brand/create"><i className='bi bi-plus text-light fs-5 float-end'></i></Link></h5>

          <div className="table-response">
            <table className='table table-bordered' id="myTable" >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Buyer</th>
                   <th>Order Status</th>
                  <th>payment Mode</th>
                  <th>Payment Status</th>
                  <th>Total</th>
                  <th>Date</th>
                  <th></th>
                 
                </tr>
              </thead>

              <tbody>
                {
                  data.map((item) => {
                    return <tr key ={item.id}>
                      <td>{item.id}</td>
                      <td>{item.deliveryAddress?.name}
                        <br/>
                        {`[${item.deliveryAddress?.city}]`}
                      </td>
                       <td>{item.orderStatus}</td>
                      <td>{item.paymentMode}</td>
                      <td>{item.paymentStatus}</td>
                      <td>{item.total}</td>
                      <td>{new Date(item.date).toDateString()}</td>
                      <td> <Link to={`/admin/checkout/show/${item.id}`} className='btn btn-primary'><i className='bi bi-pencil'></i></Link>
                      </td>
                      
                    </tr>
                  })

                }

              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  )
}

