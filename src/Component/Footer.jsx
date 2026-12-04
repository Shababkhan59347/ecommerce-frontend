
import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Footer() {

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
    return (
        <>
            {/* <!-- Footer Start --> */}
            
            <div className="container-fluid bg-dark text-light mt-5 py-5">
                <div className="container py-5">
                    <div className="row g-5">

                        <div className="col-lg-4 col-md-6">
                            <Link to="/" className="d-inline-block text-primary text-uppercase border-bottom border-5 border-secondary mb-4">
                                <i className='"bi bi-bag-check me-2"'></i> {settingData.siteName}</Link>
                            <p className="mb-4">Apni shop is truested online shooping plateformr</p>
                            <Link to={settingData.map1} target='_blank' className="d-block text-light mb-2"><i className="bi bi-geo-alt-fill fs-5 text-primary me-3"></i>{settingData.address}</Link>
                            <Link to={`mail:${settingData.email}`} target='_blank' className="d-block text-light mb-2"><i className="bi bi-envelope-fill fs-5 text-primary me-3"></i>{settingData.email}</Link>
                            <Link to={`tel:${settingData.phone}`} target='_blank' className="d-block text-light mb-2"><i className="bi bi-telephone-fill fs-5 text-primary me-3"></i>{settingData.phone}</Link>
                        </div>



                        <div className="col-lg-4 col-md-6">
                            <h4 className="d-inline-block text-primary text-uppercase border-bottom border-5 border-secondary mb-4">
                                Popular Links</h4>
                            <div className="d-flex flex-column justify-content-start">
                                <Link className="text-light mb-2" to="/"><i className="fa fa-angle-right me-2"></i>Home</Link>
                                <Link className="text-light mb-2" to="/about"><i className="fa fa-angle-right me-2"></i>About</Link>
                                <Link className="text-light mb-2" to="/shop"><i className="fa fa-angle-right me-2"></i>shop</Link>
                                <Link className="text-light mb-2" to="/feature"><i className="fa fa-angle-right me-2"></i>Feature</Link>
                                <Link className="text-light mb-2" to="/faq"><i className="fa fa-angle-right me-2"></i>Faq</Link>
                                <Link className="text-light mb-2" to="/testimonial"><i className="fa fa-angle-right me-2"></i>Testimonial</Link>
                                <Link className="text-light mb-2" to="/contact"><i className="fa fa-angle-right me-2"></i>contact</Link>

                            </div>
                        </div>

                        <div className="col-lg-4 col-md-6">
                            <h4 className="d-inline-block text-primary text-uppercase border-bottom border-5 border-secondary mb-4">
                                Newsletter
                            </h4>
                            <form action="">
                                <div className="input-group">
                                    <input type="text" className="form-control p-2 border-0" placeholder="Your Email Address" />
                                    <button className="btn btn-primary">Subscribe</button>
                                </div>
                            </form>
                            <h6 className="text-primary text-uppercase mt-4 mb-3">Follow Us</h6>
                            <div className="d-flex">
                                <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to={settingData.twiiter}><i
                                    className="fab fa-twitter"></i></Link>
                                <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to={settingData.whatsapp}><i
                                    className="fab fa-whatsapp"></i></Link>
                                <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to={settingData.facebook}><i
                                    className="fab fa-facebook"></i></Link>
                                <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to={settingData.linkedin}><i
                                    className="fab fa-linkedin"></i></Link>
                                <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to={settingData.youtube}><i
                                    className="fab fa-youtube"></i>
                                </Link>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div className="container-fluid bg-dark text-light border-top border-secondary py-4">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-md-6 text-center text-md-start">
                            <p className="mb-md-0">&copy; <a className="text-primary" href="#!">Your Site Name</a>. All Rights Reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            <p className="mb-0">Designed by <a className="text-primary" href="https://htmlcodex.com"
                                target="_blank">HTML Codex</a>. Distributed by <a href="https://themewagon.com"
                                    target="_blank">ThemeWagon</a>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* <!-- Footer End --> */}
        </>
    )
}
