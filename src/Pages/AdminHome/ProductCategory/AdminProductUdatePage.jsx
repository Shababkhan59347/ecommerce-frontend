import React, { useEffect, useRef, useState } from 'react'
import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'

import formValidator from '../../../Validators/FormValidator'
import ImageValidator from '../../../Validators/ImageValidator'

import { updateProduct, getProduct } from '../../../Redux/ActionCreators/ProductActionCreators '

import { getMaincategory } from '../../../Redux/ActionCreators/MaincategoryActionCreators'
import { getSubcategory } from '../../../Redux/ActionCreators/SubcategoryActionCreators '
import { getBrand } from '../../../Redux/ActionCreators/BrandActionCreators '

let colors = ['white', 'black', 'blue', 'red', 'green', 'yellow']
let sizes = [28, 30, 32, 34, 36, 40,"normal"]
var rte;

export default function AdminProductUpdatePage() {

  var refdiv = useRef(null)
   let{id}=useParams()
  let [data, setData] = useState(
    {
      name: '',
      maincategory: '',
      subcategory: '',
      brand: '',
      color: [],
      size: [],
      basePrice: 0,
      discount: 0,
      finalPrice:0,
      stock: true,
      stockQuantity: 0,
      pic: [],
      status: 'true'
    })

  let [errorMassage, setErrorMassage] = useState({
      name: 'name is mandatory',
    color: 'please Select Atleast one color ',
    size: ' please Select Atleast one size',
    basePrice: 'basePrice is mandatory',
    discount: 'Discount is mandatory',
    stockQuantity: 'stokQuantity is mandatory',
    pic:"pic is mandatory",
  })
  let [show, setShow] = useState(false)

  let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
  let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
  let BrandStateData = useSelector(state => state.BrandStateData)
  let ProductStateData = useSelector(state => state.ProductStateData)
  let dispatch = useDispatch()

  let navigate = useNavigate()



  function getInputData(e) {
    let name = e.target.name
    let value = name === 'pic' ? Array.from(e.target.files).map(x => ["product/"] + x.name) : e.target.value
    //let value = name ==='pic' ? e.target.files[0] : e.target.value      // for real backend



    setData({ ...data, [name]: name === "status" || name == "stock" ? (value === "1" ? true : false) : value })
    setErrorMassage({ ...errorMassage, [name]: name === "pic" ? ImageValidator(e) : formValidator(e) })
  }

  function getCheckboxData(key, value) {
    let arr = key === 'color' ? data.color : data.size
    if (arr.includes(value))
      arr = arr.filter(x => x !== value)
    else
      arr.push(value)
    setErrorMassage({ ...errorMassage, [key]: arr.length ? "" : `please Select Atleast one ${key}` })
    setData({ ...data, [key]: arr })
  }

  async function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMassage).find(x => x !== "")
    if (error)
      setShow(true)
    else {
      let item = ProductStateData.find(x => x.name?.toLowerCase() === data.name?.toLowerCase())
     if (item) {
        setErrorMassage({ ...error, name: "Product with this name exist" })
        setShow(true)
      }


      else {
                let finalPrice = Number(data.basePrice)-(Number(data.basePrice) * Number(data.discount) / 100)

        dispatch(updateProduct({...data,finalPrice:finalPrice}))

        // let formData= new formData
        // formData.append("name",data.name)
        // formData.append("pic",data.pic)
        // formData.append("status",data.status)
        // dispatch(UpdateProduct(formData))
        navigate('/admin/product')
      }
    }
  }
  

  useEffect(() => {
    (() => {
      dispatch(getMaincategory())

    })()

  }, [MaincategoryStateData.length])


  useEffect(() => {
    (() => {
      dispatch(getSubcategory())

    })()

  }, [SubcategoryStateData.length])

  useEffect(() => {
    (() => {
      dispatch(getBrand())

    })()

  }, [BrandStateData.length])

   useEffect(() => {
    (() => {
      dispatch(getProduct())  
       rte = new window.RichTextEditor(refdiv.current)
      if(ProductStateData.length){
        let item=ProductStateData.find(x=>x.id===id)
        if(item){
          setData({...data,...item})
          rte.setHTMLCode(item.discription)
        }
        else 
          navigate("/admin/product")
      }
    })()

  }, [ProductStateData.length])
  return (
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light"> Update Product <Link to="/admin/product"><i className='bi bi-arrow-left text-light fs-5 float-end'></i></Link></h5>
          <form onSubmit={postData}>
            <div className='row'>

              <div className='col-12 mb-3'>
                <label>Name</label>
                <input type="text" name="name" value={data.name} onChange={getInputData} placeholder='Product Name'
                  className={`form-control ${show && errorMassage.name ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.name ? <p className='text-danger'>{errorMassage.name}</p> : null}
              </div>

              <div className='col-md-3 mb-3'>
                <label>Maincategory</label>
                <select name="maincategory"value={data.maincategory} onChange={getInputData} className='form-select border-primary' >
                  {
                    MaincategoryStateData.filter(x => x.status).map(item => {
                      return <option key={item.name}> {item.name}</option>
                      // return <option key={item.id} value={item.id}>{item.name}
                    })
                  }
                </select>
              </div>

              <div className='col-md-3 mb-3'>
                <label>Subcategory</label>
                <select name="subcategory" value={data.subcategory}onChange={getInputData} className='form-select border-primary'>
                  {
                    SubcategoryStateData.filter(x => x.status).map(item => {
                      return <option key={item.name}>{item.name}</option>
                      // return <option key={item.id} value={item.id}>{item.name}
                    })
                  }
                </select>
              </div>

              <div className='col-md-3 mb-3'>
                <label>Brand</label>
                <select name="brand" value={data.brand} onChange={getInputData} className='form-select border-primary'>
                  {
                    BrandStateData.filter(x => x.status).map(item => {
                      return <option key={item.name}>{item.name}</option>
                      // return <option key={item.id} value={item.id}>{item.name}
                    })
                  }
                </select>
              </div>

              <div className='col-md-3 mb-3'>
                <label>Stock</label>
                <select name="stock" value={data.stock} onChange={getInputData} className='form-select border-primary'>
                  <option value="1">In stock</option>
                  <option value="0">Out of Stock</option>
                </select>
              </div>

              <div className='col-12 mb-3'>
                <label>Color</label>
                <div className='row border border-primary p-2 m-1 rounded'>
                  {colors.map((item, index) => {
                    return <div key={index} className='mb-3 col-xl-2 col-lg-3 col-md-4 col-6'>
                      <input type='checkbox' onChange={() => getCheckboxData('color', item)} checked={data.color.includes(item)} name={item} />
                      <label className='ms-2'>{item}</label>
                    </div>
                  })}
                </div>
                {show && errorMassage.color ? <p className='text-danger'>{errorMassage.color}</p> : null}
              </div>

              <div className='col-12 mb-3'>
                <label>Size</label>
                <div className='row border border-primary p-2 m-1 rounded'>
                  {sizes.map((item, index) => {
                    return <div key={index} className='mb-3 col-xl-2 col-lg-3 col-md-4 col-6'>
                      <input type='checkbox' onChange={() => getCheckboxData('size', item)} checked={data.size.includes(item)} name={item} />
                      <label className='ms-2'>{item}</label>
                    </div>
                  })}
                </div>
                {show && errorMassage.size ? <p className='text-danger'>{errorMassage.size}</p> : null}
              </div>
             <div className='col-lg-6 mb-3'>
                <label>Base price</label>

                <input type="Number" name="basePrice"  value={data.basePrice}onChange={getInputData} placeholder='Product Base price'
                  className={`form-control ${show && errorMassage.basePrice ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.basePrice ? <p className='text-danger'>{errorMassage.basePrice}</p> : null}
              </div>

              <div className='col-lg-6 mb-3'>
                <label>Discount</label>
                <input type="Number" name="discount" value={data.discount} onChange={getInputData} placeholder='Product discount'
                  className={`form-control ${show && errorMassage.discount ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.discount ? <p className='text-danger'>{errorMassage.discount}</p> : null}
              </div>

              <div className='col-12 mb-3'>
                <label>Description</label>
                <div ref={refdiv}></div>
              </div>

              <div className='col-lg-4 mb-3'>
                <label> stockQuantity</label>
                <input type="Number" name="stockQuantity" value={data.stockQuantity} onChange={getInputData} placeholder=''
                  className={`form-control ${show && errorMassage.stockQuantity ? 'border-danger' : 'border-primary'}`} />
                {show && errorMassage.stockQuantity ? <p className='text-danger text-capitalize'>{errorMassage.stockQuantity}</p> : null}
              </div>

              <div className='col-lg-4 mb-3'>
                <label>Pic</label>
                <input type="file" name="pic" multiple onChange={getInputData}
                  className={`form-control ${show && errorMassage.pic ? 'border-danger' : 'border-primary'}`} />
                {show&&errorMassage.pic?errorMassage.pic?.split(".").map((err,index)=>{
                  return <p className='text-danger'key={index}>{err}</p>
                }):null}
              </div>

              <div className='col-lg-4 mb-3'>
                <label>Status</label>
                <select name='status'  value={data.status?"1":"0"} onChange={getInputData} className='form-select border-primary'>
                  <option value='1'>Active</option>
                  <option value='0'>Inactive</option>
                </select>
              </div>
            </div>
            <div className='col-lg-12'>
              <button type='submit' className='btn btn-primary w-100'>update </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
