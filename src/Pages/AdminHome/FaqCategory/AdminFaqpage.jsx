import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'

//install library in project => npm install datatables.net-dt
import DataTable from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';

import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { deleteFaq, getFaq } from '../../../Redux/ActionCreators/FaqActionCreators ';




export default function AdminFaqpage() {
  let [data, setData] = useState([])

  let FaqStateData=useSelector(state=>state.FaqStateData)
  let dispatch=useDispatch()

   function deleteRecord(id) {
    if (window.confirm("are you sure to delelte this item")) {
    dispatch(deleteFaq({id:id}))
    setData(data.filter(x => x.id !== id))
    }

  }
  useEffect(() => {
    let time = ( () => {
      dispatch(getFaq())
     if(FaqStateData.length)
      setData(FaqStateData)
    else
      setData([])
      
      let time = setTimeout(()=>{
         new DataTable('#myTable');
      },500)
    return time
    
    })()
  return ()=> clearTimeout(time)
  }, [FaqStateData.length])

  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light">Faq <Link to="/admin/faq/create"><i className='bi bi-plus text-light fs-5 float-end'></i></Link></h5>

          <div className="table-response">
            <table className='table table-bordered' id="myTable" >
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Answer</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th></th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {
                  data.map((item) => {
                    return <tr key ={item.id}>
                     
                      <td>{item.question}</td>
                        <td>{item.answer}</td>
                        <td>{item.message}</td>
                        <td>{item.status ? "Active" : "Inactive"}</td>
                      <td> <Link to={`/admin/faq/update/${item.id}`} className='btn btn-primary'><i className='bi bi-pencil'></i></Link>
                      </td>

                      <td><button className='btn btn-danger' onClick={() => deleteRecord(item.id)}><i className='bi bi-trash'></i></button></td>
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
