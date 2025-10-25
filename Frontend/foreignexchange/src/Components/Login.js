import { useState } from "react";
import Navbarss from "./Navbarss";
import { toast } from "react-toastify";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export default function Login() {
  const usertypes = ["Admin", "Seller", "User"];
  const [selecteduser, setSelecteduser] = useState('');
  const [emailid, setEmailid] = useState('');
  const [password, setPassword] = useState('');
  const navigate=useNavigate();

  function handlelogin(e)
  {
    e.preventDefault();
      if(selecteduser==="Admin" || selecteduser==="admin")
      { 
          axios
          .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
          .then((res)=>{
            sessionStorage.setItem('admid',res.data.adminid);
            navigate("/Admindashboard");
          })
          .catch((err)=>{
            toast.error(err.response.data)
        });
      }
       if(selecteduser==="Seller" || selecteduser==="seller")
      { 
          axios
          .get(`http://localhost:8080/sellerlogincheck/${emailid}/${password}`)
          .then((res)=>{
            sessionStorage.setItem('selrid',res.data.sellerid);
             navigate("/Sellerdashboard");
          })
          .catch((err)=>{
            toast.error(err.response.data)
      });
      }
       if(selecteduser==="User" || selecteduser==="user")
      { 
          axios
          .get(`http://localhost:8080/userlogincheck/${emailid}/${password}`)
          .then((res)=>{
            sessionStorage.setItem('usrid',res.data.userid);
            navigate("/Userdashboard");
          })
          .catch((err)=>{
            toast.error(err.response.data)
      });
      }
  }

  return (
    <>
      <Navbarss />
      <div className="my-5"><br />
        <div className="container mx-auto max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl shadow-md dark:shadow-white py-4 px-6 sm:px-10 bg-white dark:bg-gray-800 border-emerald-500 rounded-md">
          <div className="my-3">
            <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Login Page</h1>
            <form>
              <div className="my-2">
                <label htmlFor="userType" className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">Select User Type</label>
                <select 
                  id="userType"
                  className="block w-full border border-emerald-500 outline-emerald-800 px-2 py-2 text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={selecteduser}
                  onChange={(e) => setSelecteduser(e.target.value)}
                  required
                >
                  <option value="">--Choose Options--</option>
                  {usertypes.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="my-2">
                <label htmlFor="email" className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">Email ID</label>
                <input
                  type="email"
                  id="email"
                  value={emailid}
                  onChange={(e) => setEmailid(e.target.value)}
                  className="block w-full border border-emerald-500 outline-emerald-800 px-2 py-2 text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div className="my-2">
                <label htmlFor="password" className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full border border-emerald-500 outline-emerald-800 px-2 py-2 text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <button type="submit" className="px-4 py-1 bg-emerald-500 rounded-md text-black text-sm sm:text-lg shadow-md" onClick={handlelogin}>Submit</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
