import Footer from "./layoutes/Footer";
import Header from "./layoutes/Header";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";
import Owner from "./pages/Owner/Owner";
import Customer from "./pages/Customer/Customer";
import Customerdashboard from "./pages/Customerdashboard/Customerdashboard";
import AddProperty from "./pages/AddProperty/AddProperty";
import OwnerDashboard from "./pages/OwnerDashboard/OwnerDashboard";

import OwnerForm from "./pages/OwnerForm/OwnerForm";
import OwnerPropertyDetails from "./pages/OwnerPropertyDetails/OwnerPropertyDetails";
import Adminviewproprty from "./pages/Adminviewproprty/Adminviewproprty";
import Adminlogin from "./pages/Adminlogin/Adminlogin";
import Admin from "./pages/Admin/Admin";
import Rooms from "./pages/Rooms/Rooms";
import Signin from "./pages/Signin/Signin";
import Signup from "./pages/Signup/Signup";
import OwnerLogin from "./pages/OwnerLogin/OwnerLogin";
import OwnerSignup from "./pages/OwnerSignup/OwnerSignup";
import UpdateDetail from "./pages/UpdateDetail/UpdateDetail";
import UpdateownerDetail from "./pages/UpdateownerDetail/Updateownerdetail";
import { Route, Routes } from "react-router-dom";

function Router() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/addproperty" element={<AddProperty />} />
        <Route path="/customer" element={<Customer />} />
        <Route path="/owner" element={<Owner />} />
        <Route path="/ownerdashboard" element={<OwnerDashboard />} />
        <Route path="/customerdashboard" element={<Customerdashboard />} />
        
        <Route path="/ownerform" element={<OwnerForm />} />
        <Route
          path="/OwnerPropertyDetails/:id"
          element={<OwnerPropertyDetails />}
        />

        <Route path="/ownersignup" element={<OwnerSignup />} />
        <Route path="/adminviewproprty" element={<Adminviewproprty />} />
        <Route path="/adminlogin" element={<Adminlogin />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/ownerlogin" element={<OwnerLogin />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/updatedetail/:id" element={<UpdateDetail />} />
        <Route path="/updateownerdetail" element={<UpdateownerDetail />} />
      </Routes>
      <Footer />
    </>
  );
}
export default Router;
