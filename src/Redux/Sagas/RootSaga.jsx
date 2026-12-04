import { all } from "redux-saga/effects";
import MaincategorySagas from "./MaincategorySagas";
import SubcategorySagas from "./SubcategorySagas";
import FeatureSagas from "./FeatureSagas ";
import BrandSagas from "./BrandSagas ";
import ProductSagas from "./ProductSagas ";
import FaqSagas from "./FaqSagas ";
import SettingSagas from "./SettingSagas";
import UserSagas from "./UserSagas";
import WishlistSagas from "./WishlistSagas";
import CheckoutSagas from "./CheckoutSagas";
import TestimonialSagas from "./TestimonialSagas";
import ContactUsSagas from "./ContactUsSagas";
import NewsletterSagas from "./NewsletterSagas";
import CartSagas from "./CartSagas";

export default function* RootSaga(){
    yield all (
      [ MaincategorySagas(),
        SubcategorySagas(),
        BrandSagas(),
        ProductSagas(),
        FeatureSagas(),
        FaqSagas(),
        SettingSagas(),
        
        UserSagas(),
        WishlistSagas(),
        CheckoutSagas(),
        ContactUsSagas(),
        CartSagas(),
        NewsletterSagas(),
        TestimonialSagas(),

      ]
    )
    
}