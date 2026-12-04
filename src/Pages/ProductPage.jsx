import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct } from '../Redux/ActionCreators/ProductActionCreators '
import { useNavigate, useParams } from 'react-router-dom'

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from 'swiper/modules';
import "swiper/css";
import 'swiper/css/pagination';
import ProductSlider from '../Component/ProductSlider';
import { CreateCart, getCart } from '../Redux/ActionCreators/CartActionCreators';
import { CreateWishlist, getWishlist } from '../Redux/ActionCreators/WishlistActionCreators';


export default function ProductPage() {

  let[selected,setSelected]=useState({
    color:"",
    size:"",
    qty:1
  })
  let { id } = useParams()
  let [data, setData] = useState({})
  let [relatedProducts, setRelatedProducts] = useState([])

 let[show,setShow]=useState("Description")
   
  let ProductStateData = useSelector(state => state.ProductStateData)
  let CartStateData=useSelector(state => state.CartStateData)
  let WishlistStateData=useSelector(state => state.WishlistStateData)
  
  let dispatch = useDispatch()
  let navigate=useNavigate()
  let sliderOptions = {
    loop: true,
    modules: [Autoplay, Pagination],
    pagination: {
      clickable: true,
    },
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    }
  }

function addToCart(){
  let item=CartStateData.find(x=>x.user === localStorage.getItem("userid") && x.product === id)
  if(!item){
   item={
    user:localStorage.getItem("userid"),
    product:id,
    color:selected.color,
    size:selected.size,
    qty:selected.qty,
    total:selected.qty*data.finalPrice,

    // remove folloing line in case of real backend
    name:data.name,
    brand:data.brand,
    stockQuantity:data.stockQuantity,
    finalPrice:data.finalPrice,
    pic:data.pic[0]
   }
  
   dispatch(CreateCart(item))
  }
  navigate("/cart")
}  

function addToWishlist(){
  let item=WishlistStateData.find(x=>x.user === localStorage.getItem("userid") && x.product === id)
  if(!item){
   item={
    user:localStorage.getItem("userid"),
    product:id,
   

    // remove folloing line in case of real backend
    name:data.name,
    brand:data.brand,
    color:data.color,
    size:data.size,
    stockQuantity:data.stockQuantity,
    finalPrice:data.finalPrice,
    pic:data.pic[0]
   }
   dispatch(CreateWishlist(item))
  }
  navigate("/wishlist")
  }

  
  useEffect(() => {
    (() => {
      dispatch(getProduct())
      if (ProductStateData.length) {
        let item = ProductStateData.find(x => x.id === id)
        if (item) {
          setData(item)
          setSelected({
            ...selected,
            color:item.color[0],
            size:item.size[0]
          })
          setRelatedProducts(ProductStateData.filter(x => x.maincategory === item.maincategory))
        } else
          window.history.back()
      }
    })()
  }, [])

  useEffect(()=>{
    (()=>dispatch(getCart()))()
  },[CartStateData.length])

  useEffect(()=>{
    (()=>dispatch(getWishlist()))()
  },[WishlistStateData.length])

  return (
    <div className='container my-3'>
      <div className='row'>
        <div className='col-md-6'>
          <Swiper {...sliderOptions}>
          {
            data?.pic?.map((item,index)=>{
              return <SwiperSlide key={index}>
                <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item}`} height={500} className='w-100'></img>
              </SwiperSlide>
            })
              }
          </Swiper>
        </div>
          <div className='col-md-6'>
            <h5 className='bg-primary p-2 text-center text-light'>{data.name ?? ""}</h5>
            <table className='table table-bordered'>
              <tbody>
                <tr>
                  <th>Maincategory</th>
                  <td>{data.maincategory}</td>
                </tr>

                <tr>
                  <th>Subcategory</th>
                  <td>{data.subcategory}</td>
                </tr>

                <tr>
                  <th>Brand</th>
                  <td>{data.brand}</td>
                </tr>

                <tr>
                  <th>Colors</th>
                  <td>{
                  data?.color?.map((item,index)=>{
                  return <button key={index} onClick={()=>setSelected({...selected,color:item})} className={`btn ${selected.color===item ?`btn-primary`:`btn-light`}`}>{item}</button>
                  })
                  }</td>
                </tr>

                <tr>
                  <th>Size</th>
                  <td>{
                  data?.size?.map((item,index)=>{
                  return <button key={index} onClick={()=>setSelected({...selected,size:item})} className={`btn ${selected.size===item ?`btn-primary`:`btn-light`}`}>{item}</button>
                  })
                  }</td>
                </tr>
                 
                 <tr>
                  <th>BasePrice</th>
                  <td>{data.basePrice}</td>
                </tr>
                 <tr>
                  <th>Discount</th>
                  <td>{data.discount}%</td>
                </tr>

                <tr>
                  <th>Final Price</th>
                  <td>{data.finalPrice}</td>
                </tr>
                
                <tr>
                  <th>Stock</th>
                  <td>{data.stockQuantity}</td>
                  
                </tr>
                <tr>
                  <td colSpan={2}>
                    {
                    data.stock?
                    <div className='row'>
                      <div className='col-md-4'>
                       <div className='btn-group w-100'>
                          <button className='btn btn-primary' onClick={()=>selected.qty>1 ? setSelected({...selected,qty: selected.qty-1}):null}><i className='bi bi-dash'></i></button>
                          <h5 className='w-25 text-center'>{selected.qty}</h5>
                          <button className='btn btn-primary'  onClick={()=>selected.qty< data.stockQuantity ? setSelected({...selected,qty: selected.qty+1}):null}><i className='bi bi-plus'></i></button>
                       </div>
                      </div>
                      <div className='col-md-8'>
                       <div className='btn-group w-100'>
                        <button className='btn btn-primary' onClick={addToCart}><i className='bi bi-cart-check'></i>Add to cart</button>
                       <button className='btn btn-primary'onClick={addToWishlist}><i className='bi bi-heart'></i>Add to wishlist</button>
                       </div>
                      </div>
                    </div>
                    :
                    <button className='btn btn-primary'onClick={addToWishlist}><i className='bi bi-heart'></i>Add to wishlist</button>
}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
      </div>
<ul class="nav nav-tabs">
  <li class="nav-item">
    <button className="nav-link "  >Description</button>
  </li>
  <li class="nav-item">
    <button className="nav-link" >Reviews</button>
  </li>

</ul>
        <div className='mt-3'>
          <ProductSlider maincategory="Related Products" data={relatedProducts}/>
        </div>
    </div>
  )
}
