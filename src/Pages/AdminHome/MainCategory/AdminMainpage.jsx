import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'

//install library in project => npm install datatables.net-dt
import DataTable from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';

import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import {  getMaincategory,deleteMaincategory } from '../../../Redux/ActionCreators/MaincategoryActionCreators';


export default function AdminMainpage() {
  let [data, setData] = useState([])

  let MaincategoryStateData=useSelector(state=>state.MaincategoryStateData)
  let dispatch=useDispatch()

   function deleteRecord(id) {
    if (window.confirm("are you sure to delelte this item")) {
    dispatch(deleteMaincategory({id:id}))
    setData(data.filter(x => x.id !== id))
    }

  }
  useEffect(() => {
    let time = ( () => {
      dispatch(getMaincategory())
     if(MaincategoryStateData.length)
      setData(MaincategoryStateData)
    else
      setData([])
      
      let time = setTimeout(()=>{
         new DataTable('#myTable');
      },500)
    return time
    
    })()
  return ()=> clearTimeout(time)
  }, [MaincategoryStateData.length])

  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light">MainCategory <Link to="/admin/maincategory/create"><i className='bi bi-plus text-light fs-5 float-end'></i></Link></h5>

          <div className="table-response">
            <table className='table table-bordered' id="myTable" >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Pic</th>
                  <th>Status</th>
                  <th></th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {
                  data.map((item) => {
                    return <tr key ={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>

                      <td><Link to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`} target='_blank' rel="noreferrer">
                        <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item.pic}`} height={70} width={50} alt=""></img></Link>
                      </td>
                      <td>{item.status ? "Active" : "Inactive"}</td>
                      <td> <Link to={`/admin/maincategory/update/${item.id}`} className='btn btn-primary'><i className='bi bi-pencil'></i></Link>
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
