import { combineReducers } from "@reduxjs/toolkit";
import MaincategoryReducer from "./MaincategoryReducer";
import SubcategoryReducer from "./SubcategoryReducer ";
import FeatureReducer from "./FeatureReducer";
import SettingReducer from "./SettingReducer";
import BrandReducer from "./BrandReducer ";
import ProductReducer from "./ProductReducer ";
import FaqReducer from "./FaqReducer";
import UserReducer from "./UserReducer";
import CheckoutReducer from "./CheckoutReducer";
import ContactUsReducer from "./ContactUsReducer";
import WishlistReducer from "./WishlistReducer";
import CartReducer from "./CartReducer";
import NewsletterReducer from "./NewsletterReducer";
import TestimonialReducer from "./TestimonialReducer";


export default combineReducers({
    MaincategoryStateData: MaincategoryReducer,
    SubcategoryStateData: SubcategoryReducer,
    BrandStateData: BrandReducer,
    ProductStateData: ProductReducer,
    FeatureStateData: FeatureReducer,
    FaqStateData: FaqReducer,
    SettingStateData: SettingReducer,
    UserStateData:UserReducer,
    CheckoutStateData:CheckoutReducer,
    ContactUsStateData:ContactUsReducer,
   WishlistStateData:WishlistReducer,
    CartStateData:CartReducer,
   NewsletterStateData:NewsletterReducer,
   TestimonialStateData:TestimonialReducer
   
    
}

)