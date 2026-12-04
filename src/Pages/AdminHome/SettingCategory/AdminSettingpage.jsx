import React, { useEffect, useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
 import { ToastContainer, toast } from 'react-toastify';//install tostify

import AdminSlidebar from '../../../Component/Admin/AdminSlidebar'
import { getSetting, CreateSetting, updateSetting } from '../../../Redux/ActionCreators/SettingActionCreators ';
var rtePrivacyPolicy;
var rteTermConditions;
var rteRefundPolicy;

export default function AdminSettingpage() {
  var refdivPrivacyPolicy = useRef(null)
  var refdivTermsConditions = useRef(null)
  var refdivRefundPolicy = useRef(null)
  let [data, setData] = useState({
    siteName: '',
    map1: '',
    map2: '',
    address: '',
    email: '',
    phone: '',
    whatsapp: '',
    twitter: '',
    facebook: '',
    linkedin: '',
    instgram: '',
    youtube: '',
    privacyPolicy: '',
    termConditons: '',
    refundPolicy: '',
  })

  let SettingStateData = useSelector(state => state.SettingStateData)
  let dispatch = useDispatch()



  function getInputData(e) {
    let { name, value } = e.target
    setData({ ...data, [name]: value })
  }

  function postData(e) {
    e.preventDefault(e)
    let item={
      ...data,
      privacyPolicy:rtePrivacyPolicy.getHTMLCode(),
       termConditonsy:rteTermConditions.getHTMLCode(),
        refundPolicy:rteRefundPolicy.getHTMLCode(),
    }
    if (SettingStateData.length){
        dispatch ( updateSetting({ ...data }))

    }
  
    else
     dispatch( CreateSetting({ ...data }))
     toast("Record has been updated")
  }


  useEffect(() => {
  dispatch(getSetting())
   rtePrivacyPolicy = new window.RichTextEditor(refdivPrivacyPolicy.current);
   rteTermConditions = new window.RichTextEditor(refdivTermsConditions.current);
   rteRefundPolicy = new window.RichTextEditor(refdivRefundPolicy.current);
  
 if (SettingStateData.length){
       let item= SettingStateData[0] 
      setData({ ...data, ...item })
      rtePrivacyPolicy.setHTMLCode(item.privacyPolicy? item.privacyPolicy:"");
      rteTermConditions.setHTMLCode(item.termConditons?item.termConditons:"");
      rteRefundPolicy.setHTMLCode(item.refundPolicy?item.refundPolicy:"");
    }

  }, [SettingStateData.length])
  return (

<>
<ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="colored"

/>
    <div className='container-fluid my-3'>
      <div className='row'>
        <div className='col-lg-3'>
          <AdminSlidebar />
        </div>
        <div className='col-lg-9'>
          <h5 className="bg-primary text-center p-2 text-light"> Configuration Setting </h5>
          <form onSubmit={postData}>
            <div className='row'>
              <div className='col-12 mb-3'>
                <label>Google Map 1</label>
                <input type='url' name='map1' onChange={getInputData} value={data.map1} placeholder='Google Map1' className='form-control border-primary' />
              </div>

              <div className='col-12 mb-3'>
                <label>Google Map 2</label>
                <input type='url' name='map2' onChange={getInputData} value={data.map2} placeholder='Google Map2' className='form-control border-primary' />
              </div>

              <div className='col-12 mb-3'>
                <label>Address</label>
                <input type='text' name='address' onChange={getInputData} value={data.address} placeholder='Address' className='form-control border-primary' />
              </div>

              <div className='col-md-3 mb-3'>
                <label>SiteName</label>
                <input type='text' name='siteName' onChange={getInputData} value={data.siteName} className='form-control border-primary' />
              </div>

              <div className='col-md-3 mb-3'>
                <label>Phone</label>
                <input type='text' name='phone' onChange={getInputData} value={data.phone} className='form-control border-primary' />
              </div>

              <div className='col-md-3 mb-3'>
                <label>whatsapp</label>
                <input type='text' name='whatsapp' onChange={getInputData} value={data.whatsapp} className='form-control border-primary' />
              </div>

              <div className='col-md-3 mb-3'>
                <label>Email Address</label>
                <input type='text' name='email' onChange={getInputData} value={data.email} className='form-control border-primary' />
              </div>

              <div className='col-12 mb-3'>
                <label>PrivacyPolicy</label>
                <div ref={refdivPrivacyPolicy}></div>
              </div>

              <div className='col-12 mb-3'>
                <label>TermConditions</label>
                <div ref={refdivTermsConditions}></div>
              </div>

              <div className='col-12 mb-3'>
                <label>RefundPolicy</label>
                <div ref={refdivRefundPolicy}></div>
              </div>


              <div className='col-md-6 mb-3'>
                <label>Facebook profile page URL </label>
                <input type='url' name='facebook' onChange={getInputData} value={data.facebook} className='form-control border-primary' />
              </div>


              <div className='col-md-6 mb-3'>
                <label>Linkedin profile page URL </label>
                <input type='url' name='linkedin' onChange={getInputData} value={data.linkedin} className='form-control border-primary' />
              </div>

              <div className='col-md-6 mb-3'>
                <label>instagram profile page URL </label>
                <input type='url' name=' instgram' onChange={getInputData} value={data.instgram} className='form-control border-primary' />
              </div>

              <div className='col-md-6 mb-3'>
                <label>Twitter profile page URL </label>
                <input type='url' name='twitter' onChange={getInputData} value={data.twitter} className='form-control border-primary' />
              </div>

              <div className='col-md-6 mb-3'>
                <label>Youtube profile page URL </label>
                <input type='url' name='youtube' onChange={getInputData} value={data.youtube} className='form-control border-primary' />
              </div>
            </div>


          <div className='col-12'>
            <button type = "submit" className='btn btn-primary'>Submit</button>
          </div>


          </form>
        </div>

      </div>
    </div>
</>
  )
}
