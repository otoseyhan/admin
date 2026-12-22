//Install
import React from "react";
//Install
import "swiper/css";
//Install
import "swiper/css/navigation";
//Install
import "swiper/css/pagination";
//Install
import "bootstrap/dist/css/bootstrap.min.css";
//Install
import "./App.css";
//Install
import "./Responsive.css";
//Install
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//Install
import Main from "./Component/Main";
//Install
import Overview from "./Component/Tab/Overview/Default";
//Install
import About from "./Component/Tab/About/Default";
//Install
import Cookie from "./Component/Tab/Corporation/Cookie";
//Install
import Use from "./Component/Tab/Corporation/Use";
//Install
import GDPR from "./Component/Tab/Corporation/Default";
//Install
import Agreement from "./Component/Tab/About/Agreement";
//Install
import Career from "./Component/Tab/Career/Default";
//Install
import Help from "./Component/Tab/Help/Default";
//Install
import Faq from "./Component/Tab/FAQ/Default";
//Install
import Revise from "./Component/Tab/FAQ/Update";
//Install
import User from "./Component/Tab/Account/Default";
//Install
import Edit from "./Component/Tab/Account/Update";
//Install
import Blog from "./Component/Tab/Blog/Default";
//Install
import Order from "./Component/Tab/Blog/Order";
//Install
import Update from "./Component/Tab/Blog/Update";
//Install
import Information from "./Component/Tab/Information/Default";
//Install
import Social from "./Component/Tab/Social/Default";
//Install
import Google from "./Component/Tab/Google/Default";
//Install
import Model from "./Component/Tab/Model/Default";
//Install
import Upgrade from "./Component/Tab/Model/Update";
//Install
import Brand from "./Component/Tab/Brand/Default";
//Install
import Rewrite from "./Component/Tab/Brand/Update";
//Install
import Sub from "./Component/Tab/Category/Default";
//Install
import Configure from "./Component/Tab/Category/Update";
//Install
import Category from "./Component/Tab/Categories/Default";
//Install
import Improve from "./Component/Tab/Categories/Update";
//Install
import Product from "./Component/Tab/Product/Default";
//Install
import Customize from "./Component/Tab/Product/Update";
//Install
import List from "./Component/Tab/Product/Order";
//Install
import Error from "./Component/Tab/Error/Order";
//Install
import OTOCikma from "./Component/Tab/API/Default/Add/Default";
//Install
import Excel from "./Component/Tab/API/Root/Default";
//Install
import XLUpdate from "./Component/Tab/API/Update/Default";
//Install
import Image from "./Component/Tab/API/Image/Default";
//Install
import Footer from "./Component/Footer";

//Element
function App() {
  //Element
  return (
    //Element 
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main />}></Route>
          <Route path="/overview" element={<Overview />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/cookie" element={<Cookie />}></Route>
          <Route path="/use" element={<Use />}></Route>
          <Route path="/gdpr" element={<GDPR />}></Route>
          <Route path="/agreement" element={<Agreement />}></Route>
          <Route path="/human-resource" element={<Career />}></Route>
          <Route path="/help" element={<Help />}></Route>
          <Route path="/faq" element={<Faq />}></Route>
          <Route path="/faq-update/:ID" element={<Revise />}></Route>
          <Route path="/blog" element={<Blog />}></Route>
          <Route path="/blog-order" element={<Order />}></Route>
          <Route path="/blog-edit/:ID" element={<Update />}></Route>
          <Route path="/setting" element={<Information />}></Route>
          <Route path="/social" element={<Social />}></Route>
          <Route path="/map" element={<Google />}></Route>
          <Route path="/account" element={<User />}></Route>
          <Route path="/user-update/:ID" element={<Edit />}></Route>
          <Route path="/brand/" element={<Brand />}></Route>
          <Route path="/brand-edit/:ID" element={<Rewrite />}></Route>
          <Route path="/model/:Brand" element={<Model />}></Route>
          <Route path="/model-edit/:ID" element={<Upgrade />}></Route>
          <Route path="/sub/:ID" element={<Sub />}></Route>
          <Route path="/sub-edit/:ID" element={<Configure />}></Route>
          <Route path="/categories" element={<Category />}></Route>
          <Route path="/category-edit/:ID" element={<Improve />}></Route>
          <Route path="/product" element={<Product />}></Route>
          <Route path="/product-edit/:ID" element={<Customize />}></Route>
          <Route path="/product-order" element={<List />}></Route>
          <Route path="/error-order" element={<Error />}></Route>
          <Route path="/excel" element={<Excel />}></Route>
          <Route path="/excel-update" element={<XLUpdate />}></Route>
          <Route path="/otocikma" element={<OTOCikma />}></Route>
          <Route path="/image" element={<Image />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}
//Element
export default App;
