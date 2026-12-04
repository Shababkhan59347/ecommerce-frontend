import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from 'swiper/modules';
import "swiper/css";
import { Link } from 'react-router-dom';

import About from '../Component/About'
import Features from '../Component/Feature'
import Product from '../Component/Product';
import ProductSlider from '../Component/ProductSlider'
import Testimonial from '../Component/Testimonial';


import { getSetting } from '../Redux/ActionCreators/SettingActionCreators ';
import { getProduct } from '../Redux/ActionCreators/ProductActionCreators ';
import { getMaincategory } from '../Redux/ActionCreators/MaincategoryActionCreators';


export default function HomePage() {
  let [settingData, setSettingData] = useState({
    siteName: import.meta.env.VITE_APP_SITE_NAME
  })

  let SettingStateData = useSelector(state => state.SettingStateData)
    let ProductStateData = useSelector(state => state.ProductStateData)
      let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
  let dispatch = useDispatch()

  let sliderOptions = {
    loop: true,
    modules: [Autoplay],

    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    }
  }


  useEffect(() => {
    (() => {

      dispatch(getSetting())

      if (SettingStateData.length) {
        let item = SettingStateData[0]

        setSettingData({
          siteName: item.siteName ? item.siteName : settingData.siteName,

        })
      }
    })()
  }, [SettingStateData.length])

  useEffect(() => { (() => dispatch(getProduct()))() 
  }, [ProductStateData.length])

    useEffect(() => { (() => dispatch(getMaincategory()))() 
  }, [MaincategoryStateData.length])
  return (
    <>
      {/*  <!-- Hero Start --> */}
      <Swiper {...sliderOptions}>
        <SwiperSlide>
          <div className=" mb-5 ">
            <img src="/images/banner1.jpg" className='my-banner-image' alt="" />
            <div className="container py-5">
              <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                  <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5"
                    style={{ borderColor: "rgba(256, 256, 256, .3) !important" }}>Welcome To Apni Shop</h5>
                  <h1 className="display-1 text-dark mb-md-4">Where fasion meets elegace  </h1>
                  <div className="pt-2">
                    <Link href="/shop?mc=female" className="btn btn-light rounded-pill py-md-3 px-md-5 mx-2">shop now</Link>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className=" mb-5 ">
            <img src="/images/p26.jpg" className='my-banner-image' alt="" />
            <div className="container py-5">
              <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                  <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5"
                    style={{ borderColor: "rgba(256, 256, 256, .3) !important" }}>Welcome To Apni Shop</h5>
                  <h1 className="display-1 text-dark mb-md-4">Where fasion meets elegace  </h1>
                  <div className="pt-2">
                    <a href="#!" className="btn btn-light rounded-pill py-md-3 px-md-5 mx-2">shop now</a>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className=" mb-5 ">
            <img src="/images/p4.jpg" className='my-banner-image' alt="" />
            <div className="container py-5">
              <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                  <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5"
                    style={{ borderColor: "rgba(256, 256, 256, .3) !important" }}>Welcome To Apni Shop</h5>
                  <h1 className="display-1 text-dark mb-md-4">Where fasion meets elegace  </h1>
                  <div className="pt-2">
                    <a href="#!" className="btn btn-light rounded-pill py-md-3 px-md-5 mx-2">shop now</a>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>


      {/* <!-- Hero End --> */}

      <About />
      {
      MaincategoryStateData.filter(x=>x.status).map((item)=>{
        let data=ProductStateData.filter(x=>x.maincategory==item.name)
        if(data.length)
        return <ProductSlider key={item.id} maincategory={item.name} data={data}/>
      })
      }
        <Features />
      <Product maincategory ={MaincategoryStateData.filter(x=>x.status)} data={ProductStateData.filter(x=>x.status)}/>
    <Testimonial/>

    </>

  )
}
