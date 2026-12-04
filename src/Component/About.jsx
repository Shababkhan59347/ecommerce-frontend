import React from 'react'

export default function About() {
  return (
    <>
     <div className="container-fluid py-5">
        <div className="container">
            <div className="row gx-5">
                <div className="col-lg-5 mb-5 mb-lg-0" style={{minHeight: "500px"}}>
                    <div className="position-relative h-100">
                        <img className="position-absolute w-100 h-100 rounded" src="/images/banner1.jpg"
                            style={{objectFit: "cover"}}/>
                    </div>
                </div>
                <div className="col-lg-7">
                    <div className="mb-4">
                        <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">About Us</h5>
                        <h1 className="display-4">Your Trusted Destination for Quality Products, Great Deals, and Seamless Online Shopping</h1>
                    </div>
                    <p>Welcome to our eCommerce store, where convenience meets quality. We are dedicated to bringing you a carefully curated selection of products at competitive prices, all in one easy-to-navigate platform. Our mission is to make online shopping simple, secure, and enjoyable, with fast delivery, reliable customer support, and a commitment to customer satisfaction. Whether you're searching for everyday essentials or something special, we strive to provide a smooth shopping experience that keeps you coming back with confidence.</p>
                    <div className="row g-3 pt-3">
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-circle py-4">
                                <i className="bi bi-patch-check fs-1 text-primary mb-3"></i>
                                <h6 className="mb-0">100%<small className="d-block text-primary">Genuine Product</small></h6>
                            </div>
                        </div>
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-circle py-4">
                                <i className="bi bi-headphones fs-1 text-primary mb-3"></i>
                                <h6 className="mb-0">24/7<small className="d-block text-primary">Customer support</small></h6>
                            </div>
                        </div>
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-circle py-4">
                                <i className="bi bi-people fs-1 text-primary mb-3"></i>
                                <h6 className="mb-0">10000+<small className="d-block text-primary">Happy customers</small></h6>
                            </div>
                        </div>
                        <div className="col-sm-3 col-6">
                            <div className="bg-light text-center rounded-circle py-4">
                                <i className="bi bi-arrow-repeat fs-1 text-primary mb-3"></i>
                                <h6 className="mb-0">7 Days<small className="d-block text-primary">Refund policy</small></h6>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}
