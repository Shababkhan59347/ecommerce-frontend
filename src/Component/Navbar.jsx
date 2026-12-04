import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getSetting } from '../Redux/ActionCreators/SettingActionCreators '

export default function Navbar() {
    let [settingData, setSettingData] = useState({
        siteName: import.meta.env.VITE_APP_SITE_NAME,
        address: import.meta.env.VITE_APP_ADDRESS,
        map1: import.meta.env.VITE_APP_MAP1,
        email: import.meta.env.VITE_APP_EMAIL,
        phone: import.meta.env.VITE_APP_PHONE,
        whatsapp: import.meta.env.VITE_APP_WHATSAPP,
        facebook: import.meta.env.VITE_APP_FACEBOOK,
        twiiter: import.meta.env.VITE_APP_TWITTER,
        linkedin: import.meta.env.VITE_APP_LINKEDIN,
        youtube: import.meta.env.VITE_YOUTUBE,
    })

    let SettingStateData = useSelector(state => state.SettingStateData)
    let dispatch = useDispatch()

    let navigate=useNavigate()
  function  logOut(){
    localStorage.clear()
    navigate("/login")
  }
    useEffect(() => {
        (() => {

            dispatch(getSetting())

            if (SettingStateData.length) {
              let item=SettingStateData[0] 

                setSettingData({
                    siteName:item.siteName?item.siteName:settingData.siteName,
                     address :item.address?item.address:settingData.address,
                     map1:item.map1?item.map1:settingData.map1,
                    email:item.email?item.email:settingData.email,
                      phone:item?item.phone:settingData.phone,
                     whatsapp:item?item.whatsapp:settingData.whatsapp,
                   facebook:item?item.facebook:settingData.facebook,
        })
            }
        })()
    }, [SettingStateData.length])
    return (
        <>
            {/* <!-- Topbar Start --> */}
            <div className="container-fluid py-2 border-bottom d-none d-lg-block">
                <div className="container">
                    <div className="row">
                        <div className="col-md-9 text-center text-lg-start mb-2 mb-lg-0">
                            <div className="d-inline-flex align-items-center">
                                <Link target='_blank' rel='noneforrrer' className="text-decoration-none text-body pe-3" to={settingData.map1}><i
                                    className="bi bi-geo-alt me-2"></i>
                                    <span>{settingData.address}</span>
                                </Link>

                                <Link target='_blank' rel='noneforrrer' className="text-decoration-none text-body pe-3" to={`mailto:${setSettingData.email}`}><i
                                    className="bi bi-envelope me-2"></i>
                                    <span>{settingData.email}</span>
                                </Link>

                                <Link target='_blank' rel='noneforrrer' className="text-decoration-none text-body pe-3" to={`tel:${setSettingData.phone}`}><i
                                    className="bi bi-telephone me-2"></i>
                                    <span>{settingData.phone}</span>
                                </Link>

                                <Link target='_blank' rel='noneforrrer' className="text-decoration-none text-body pe-3" to={`https://wa.me/${setSettingData.email}`}><i
                                    className="bi bi-whatsapp me-2"></i>
                                    <span>{settingData.whatsapp}</span>
                                </Link>

                            </div>
                        </div>
                        <div className="col-md-3  text-center text-lg-end">
                            <div className="d-inline-flex align-items-center">
                                <Link className="text-body px-2" to={settingData.facebook}>
                                    <i className="fab fa-facebook-f"></i>
                                </Link>
                                <Link className="text-body px-2" to={settingData.twiiter}>
                                    <i className="fab fa-twitter"></i>
                                </Link>
                                <Link className="text-body px-2" to={settingData.linkedin}>
                                    <i className="fab fa-linkedin-in"></i>
                                </Link>
                                <Link className="text-body ps-2" to={settingData.youtube}>
                                    <i className="fab fa-youtube"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Topbar End -->


    <!-- Navbar Start --> */}
            <div className="container-fluid sticky-top bg-white shadow-sm">
                <div className="container">
                    <nav className="navbar navbar-expand-lg bg-white navbar-light py-3 py-lg-0">
                        <a href="index.html" className="navbar-brand">
                            <h1 className="m-0 text-uppercase text-primary"><i className="bi bi-bag-check me-2"></i>{settingData.siteName}</h1>
                        </a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarCollapse">
                            <div className="navbar-nav ms-auto py-0">
                                <NavLink to="/" className="nav-item nav-link ">Home</NavLink>
                                <NavLink to="/about" className="nav-item nav-link">About</NavLink>
                                <NavLink to="/shop" className="nav-item nav-link">Shop</NavLink>
                                <NavLink to="/feature" className="nav-item nav-link">Feature</NavLink>
                                <NavLink to="/faq" className="nav-item nav-link">Faq</NavLink>
                                <NavLink to="/testimonial" className="nav-item nav-link">Testimonial</NavLink>
                                <NavLink to="/contact" className="nav-item nav-link">Contact US</NavLink>
                                {/* <NavLink to="/admin" className="nav-item nav-link">Admin</NavLink> */}

                                {
                                localStorage.getItem("login") ? 
                                <div className="nav-item dropdown"> 
                                    <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">{localStorage.getItem("name")}</a>
                                    <div className="dropdown-menu m-0">
                                        <Link to="/profile" className="dropdown-item">profile</Link>
                                        {localStorage.getItem("role") !=="Buyer"?<Link to="/admin" className="dropdown-item">admin dashboard</Link>:null}                                    
                                         <Link to="/orders" className="dropdown-item">orders</Link>
                                         <Link to="/wishlist" className="dropdown-item">wishlist</Link>
                                        <Link to="/cart" className="dropdown-item">cart</Link>
                                        <button onClick={logOut} className="dropdown-item">logout</button>
                                    </div>
                                </div>
                                :
                                <NavLink to="/login" className="nav-item nav-link">Login</NavLink>}
                                




                                {/* <div className="nav-item dropdown">
                               <a  className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
                               <div className="dropdown-menu m-0">
                                <a href="blog.html" className="dropdown-item">Blog Grid</a>
                                <a href="detail.html" className="dropdown-item">Blog Detail</a>
                                <a href="team.html" className="dropdown-item">The Team</a>
                                <a href="testimonial.html" className="dropdown-item">Testimonial</a>
                                <a href="appointment.html" className="dropdown-item">Appointment</a>
                                <a href="search.html" className="dropdown-item">Search</a>
                                </div>
                              </div> */}
                            
                                

                            </div>
                            
                        </div>
                    </nav>
                </div>
            </div>
            {/* <!-- Navbar End --> */}
        </>
    )
}
