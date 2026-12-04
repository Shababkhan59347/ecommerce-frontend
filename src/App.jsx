import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Footer from './Component/Footer'
import Product from './Component/Product'
import HomePage from './Pages/HomePage'
import AboutPage from './Pages/AboutPage'
import ShopPage from './Pages/ShopPage'
import FeaturePage from './Pages/FeaturePage'
import ProductPage from './Pages/ProductPage'
import TestimonialPage from './Pages/TestimonialPage'
import FaqPage from './Pages/FaqPage'
import Contact from './Pages/Contact'

import AdminhomePage from './Pages/AdminHome/AdminHomePage'

import AdminMainpage from './Pages/AdminHome/MainCategory/AdminMainpage'
import AdminMainCreatePage from './Pages/AdminHome/MainCategory/AdminMainCreatePage '
import AdminMainUpdatePage from './Pages/AdminHome/MainCategory/AdminMainUpdatePage'


import AdminSubcategorypage from './Pages/AdminHome/Subcategory/AdminSubcategorypage'
import AdminSubcategoryCreatePage from './Pages/AdminHome/Subcategory/AdminSubcategoryCreatePage '
import AdminSubcategoryUpdatePage from './Pages/AdminHome/Subcategory/AdminSubcategoryUpdatePage'


import AdminBrandpage from './Pages/AdminHome/BrandCategory/AdminBrandpage'
import AdminBrandCreatePage from './Pages/AdminHome/BrandCategory/AdminBrandCreatePage '
import AdminBrandUpdatePage from './Pages/AdminHome/BrandCategory/AdminBrandUdatePage'

import AdminProductpage from './Pages/AdminHome/ProductCategory/AdminProductpage'
import AdminProductCreatePage from './Pages/AdminHome/ProductCategory/AdminProductCreatePage '
import AdminProductUpdatePage from './Pages/AdminHome/ProductCategory/AdminProductUdatePage'

import AdminFeaturepage from './Pages/AdminHome/FeatureCategory/AdminFeaturepage'
import AdminFeatureCreatePage from './Pages/AdminHome/FeatureCategory/AdminFeatureCreatePage '
import AdminFeatureUpdatePage from './Pages/AdminHome/FeatureCategory/AdminFeatureUpdatePage'

import AdminFaqpage from './Pages/AdminHome/FaqCategory/AdminFaqpage'
import AdminFaqCreatePage from './Pages/AdminHome/FaqCategory/AdminFaqCreatePage '
import AdminFaqUpdatePage from './Pages/AdminHome/FaqCategory/AdminFaqUdatePage'

import AdminCheckoutShowPage from './Pages/AdminHome/AdminCheckout/AdminCheckoutShowPage'
import AdminCheckoutPage from './Pages/AdminHome/AdminCheckout/AdminCheckoutPage'

import AdminUserpage from './Pages/AdminHome/AdminAccount/AdminUserPage'
import AdminUserCreatePage from './Pages/AdminHome/AdminAccount/AdminUserCreatePage'
import AdminUserUpdatePage from './Pages/AdminHome/AdminAccount/AdminUserUpdatePage'


import AdminSettingpage from './Pages/AdminHome/SettingCategory/AdminSettingpage'
import PrivacypolicyPage from './Pages/Policies/PrivacypolicyPage'
import ErrorPage from './Pages/ErrorPage'

import SignUpPage from './Pages/User/SignUpPage'
import LoginPage from './Pages/User/LoginPage'
import ProfilePage from './Pages/User/ProfilePage'
import CartPage from './Pages/User/CartPage'
import CheckoutPage from './Pages/User/CheckoutPage'
import Wishlist from './Component/Users/Wishlist'
import Orders from './Component/Users/Orders'
import OrderConfirmationpage from './Component/Users/OrderConfirmation'



export default function App() {
  return (
    < BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/shop' element={<ShopPage />} />
        <Route path='/feature' element={<FeaturePage />} />
        <Route path='/product' element={<Product />}></Route>
        <Route path='/testimonial' element={<TestimonialPage />} />
        <Route path='/faq' element={<FaqPage />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/admin' element={<AdminhomePage />}></Route>
        <Route path='/product/:id' element={<ProductPage />}></Route>

        <Route path='/privacy-policy' element={<PrivacypolicyPage />}></Route>


        <Route path='/signup' element={<SignUpPage />}></Route>
        <Route path='/login' element={<LoginPage />}></Route>
        
        {localStorage.getItem("login")?
        <>
        <Route path='/profile' element={<ProfilePage />}></Route>
        <Route path='/cart' element={<CartPage />}></Route>
        <Route path='/checkout' element={<CheckoutPage />}></Route>
        <Route path='/orders' element={<Orders/>}></Route>
        <Route path='/wishlist' element={<Wishlist/>}></Route>
       <Route path='/oder-confirmation' element={<OrderConfirmationpage/>}></Route>

        </>:null}



       {
        localStorage.getItem("login") && localStorage.getItem("role") !=="Buyer" ?
        <>
         <Route path='/admin/maincategory' element={<AdminMainpage />}></Route>
         <Route path='/admin/maincategory/create' element={<AdminMainCreatePage />}></Route>
         <Route path='/admin/maincategory/update/:id' element={<AdminMainUpdatePage />}></Route>

        <Route path='/admin/subcategory' element={<AdminSubcategorypage />}></Route>
        <Route path='/admin/subcategory/create' element={<AdminSubcategoryCreatePage />}></Route>
        <Route path='/admin/subcategory/update/:id' element={<AdminSubcategoryUpdatePage />}></Route>

        <Route path='/admin/brand' element={<AdminBrandpage />}></Route>
        <Route path='/admin/brand/create' element={<AdminBrandCreatePage />}></Route>
        <Route path='/admin/brand/update/:id' element={<AdminBrandUpdatePage />}></Route>

        <Route path='/admin/product' element={<AdminProductpage />}></Route>
        <Route path='/admin/product/create' element={<AdminProductCreatePage />}></Route>
        <Route path='/admin/product/update/:id' element={<AdminProductUpdatePage />}></Route>

        <Route path='/admin/feature' element={<AdminFeaturepage />} ></Route>
        <Route path='/admin/feature/create' element={<AdminFeatureCreatePage />}></Route>
        <Route path='/admin/feature/update/:id' element={<AdminFeatureUpdatePage />}></Route>

        <Route path='/admin/faq' element={<AdminFaqpage />} ></Route>
        <Route path='/admin/faq/create' element={<AdminFaqCreatePage />} ></Route>
        <Route path='/admin/faq/update/:id' element={<AdminFaqUpdatePage />} ></Route>

         <Route path='/admin/checkout' element={<AdminCheckoutPage />} ></Route>
        <Route path='/admin/checkout/show/:id' element={<AdminCheckoutShowPage/>} ></Route>

        <Route path='/admin/setting' element={<AdminSettingpage />} ></Route>
        
        {
         localStorage.getItem('role')==='Super Admin' ?<>
         <Route path='/admin/user' element={<AdminUserpage />} ></Route>
         <Route path='/admin/user/create' element={<AdminUserCreatePage />} ></Route>
         <Route path='/admin/user/update/:id' element={<AdminUserUpdatePage />} ></Route>
         </>:null
        }
        
        </>:null
       }

        <Route path='/*' element={<ErrorPage />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}


