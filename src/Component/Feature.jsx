import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getFeature } from '../Redux/ActionCreators/FeatureActionCreators'
 
export default function Feature() {
    let FeatureStateData = useSelector(state=>state.FeatureStateData)
    let dispatch=useDispatch()

    useEffect(()=>{
        (()=>dispatch(getFeature()))()
    },[FeatureStateData.length])
    return (
        <>
            <div className="container-fluid py-5">
                <div className="container">
                    <div className="text-center mx-auto mb-5">
                        <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">Feature</h5>
                        <h1>Powerful Features Designed to Make Your Online Shopping Experience  Effortless and Enjoyable</h1>
                        <p>Our eCommerce platform is built with features that prioritize convenience, security, and satisfaction.
                            Enjoy an intuitive interface that makes browsing and searching simple, secure payment options that protect your information, and a fast, streamlined checkout process that saves you time. With real-time order tracking, personalized product recommendations, and responsive customer support,
                            we ensure every step of your shopping journey is smooth and reliable. Our goal is to provide a seamless experience that makes finding and purchasing your favorite products easier than ever</p>
                    </div>

                    <div className="row g-5">
                        {
                            FeatureStateData.filter(x => x.status).map(item => {
                                return <div className="col-lg-4 col-md-6" key={item.id}>
                                    <div
                                        className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
                                        <div className="service-icon mb-4">
                                            <span className='text-light fs-1' dangerouslySetInnerHTML={{__html:item.icon}}/>
                                        </div>
                                        <h4 className="mb-3">{item.name}</h4>
                                        <p className="m-0">{item.shortDescription}</p>
                                        
                                       
                                    </div>
                                </div>
                            })
                        }


                    </div>
                </div>
            </div>



        </>
    )
}
