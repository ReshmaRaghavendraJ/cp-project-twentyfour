import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Updatepassword()
 {
  const[sellerlist,setSellerlist]=useState({});
  const selrid = sessionStorage.getItem('selrid');
  const[password,setPassword]=useState('');
  const[confirmpassword,setConfirmpassword]=useState('');


  useEffect(()=>{
    getseller();
  },[])

  function getseller() /* Assign Values for Update Password */
  {
      axios
      .get(`http://localhost:8080/getseller/${selrid}`)
      .then((res) => {
        setSellerlist(res.data.password);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  function updatepassword(e)  /* Update Password */
  {
    e.preventDefault();
    if(password!==confirmpassword)
    {
      toast.error("New password and confirm password do not match!");
      return;
    }
    const obj={password};
       axios
      .put(`http://localhost:8080/updatepassword/${selrid}`,obj)
      .then((res) => {
        toast.success(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Update Password
        </h1>
        <form className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Current Password
            </label>
            <input
              type="password"
              placeholder="Enter current password"
              value={sellerlist}
              onChange={(e)=>setSellerlist(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmpassword}
              onChange={(e)=>setConfirmpassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-yellow-500 text-white font-semibold py-2 rounded-lg shadow-md hover:bg-yellow-700 hover:shadow-lg transition-all duration-300"
            onClick={updatepassword}
          >
            Update Password
          </button>
        </form>
        <p className="text-center text-gray-500 text-sm mt-6">
          Make sure your new password is strong and secure.
        </p>
      </div>
    </div>
  );
}
