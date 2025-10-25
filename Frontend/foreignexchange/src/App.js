import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Login from './Components/Login';
import Contact from './Components/Contact';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // ✅ Required for toast styles
import Admindashboard from './Components/Admindashboard';
import Viewsellers from './Components/Viewsellers';
import Viewusers from './Components/Viewusers';
import Addcategory from './Components/Addcategory';
import Viewtransactions from './Components/Viewtransactions';
import Viewfeedback from './Components/Viewfeedback';
import Registeruser from './Components/Registeruser';
import Registerseller from './Components/Registerseller';
import Addproducts from './Components/Addproducts';
import Addtransactions from './Components/Addtransactions';
import Viewusers1 from './Components/Viewusers1';
import Chat from './Components/Chat';
import Approvebid from './Components/Approvebid';
import Viewfeedback1 from './Components/Viewfeedback1';
import Updatepassword from './Components/Updatepassword';
import Sellerdashboard from './Components/Sellerdashboard';
import Userdashboard from './Components/Userdashboard';
import Viewproducts from './Components/Viewproducts';
import Chat1 from './Components/Chat1';
import Updatepaswd from './Components/Updatepaswd';
import Postfeedback from './Components/Postfeedback';

export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Registeruser" element={<Registeruser />} />
          <Route path="/Registerseller" element={<Registerseller />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Contact" element={<Contact />} />

          <Route path="Admindashboard" element={<Admindashboard />}>
            <Route path="Addcategory" element={<Addcategory />} />
            <Route path="Viewsellers" element={<Viewsellers />} />
            <Route path="Viewusers" element={<Viewusers />} />
            <Route path="Viewtransactions" element={<Viewtransactions />} />
            <Route path="Viewfeedback" element={<Viewfeedback />} />
          </Route> 

          <Route path="Sellerdashboard" element={<Sellerdashboard />}>
            <Route path="Addproducts" element={<Addproducts />} />
            <Route path="Addtransactions" element={<Addtransactions />} />
            <Route path="Viewusers1" element={<Viewusers1 />} />
            <Route path="Chat" element={<Chat />} />
            <Route path="Approvebid" element={<Approvebid />} />
            <Route path="Viewfeedback1" element={<Viewfeedback1 />} />
            <Route path="Updatepassword" element={<Updatepassword />} />
          </Route>

          <Route path="Userdashboard" element={<Userdashboard/>}>
            <Route path="Viewproducts" element={<Viewproducts/>} />
            <Route path="Postfeedback" element={<Postfeedback/>} />
            <Route path="Chat1" element={<Chat1 />} />
            <Route path="Updatepaswd" element={<Updatepaswd />} />
          </Route>



        </Routes>
      </Router>
      <ToastContainer /> {/* ✅ Correct name */}
    </>
  );
}
