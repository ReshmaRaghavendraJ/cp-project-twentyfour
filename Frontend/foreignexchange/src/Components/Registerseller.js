import { useState } from "react";
import Navbarss from "./Navbarss";
import axios from "axios";
import { toast } from "react-toastify";

export default function Registerseller() {
  const [nationality, setNationality] = useState("");
  const [name, setName] = useState("");
  const [emailid, setEmailid] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [pic, setPic] = useState("");

  // ✅ Fixed file upload handler
  const Image = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPic(reader.result);
    };
  };

  // ✅ Form submission
  const registerseller = (e) => {
    e.preventDefault();

    if (!name || !emailid || !address || !phoneno || !password || !nationality) {
      toast.error("Please fill all fields");
      return;
    }

    const obj = { name, address, nationality, emailid, password, phoneno, pic };

    axios
      .post("http://localhost:8080/registerseller", obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  };

  function clearAll() {
    setAddress("");
    setEmailid("");
    setName("");
    setNationality("");
    setPassword("");
    setPhoneno("");
    setPic("");
  }

  return (
    <>
      <Navbarss />

      <div className="my-5">
        <div className="container mx-auto max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl shadow-md dark:shadow-white py-4 px-6 sm:px-10 bg-white dark:bg-gray-800 border-yellow-500 rounded-md">
          <div className="my-3">
            <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Register Seller
            </h1>

            <form onSubmit={registerseller}>
              <div className="my-2">
                <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
                  Seller Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
                />
              </div>

              <div className="my-2">
                <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={phoneno}
                  onChange={(e) => setPhoneno(e.target.value)}
                  className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
                />
              </div>

              <div className="my-2">
                <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
                  Email ID
                </label>
                <input
                  type="email"
                  value={emailid}
                  onChange={(e) => setEmailid(e.target.value)}
                  className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
                />
              </div>

              <div className="my-2">
                <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
                  Address
                </label>
                <textarea
                  rows={4}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
                />
              </div>

              {/* ✅ Nationality radio buttons */}
              <div className="my-2">
                <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
                  Select Nationality
                </label>
                <div className="flex gap-4 mt-2">
                  <label>
                    <input
                      type="radio"
                      value="Foreigner"
                      checked={nationality === "Foreigner"}
                      onChange={(e) => setNationality(e.target.value)}
                      name="nationality"
                      className="mr-2"
                    />
                    Foreigner
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="Indian"
                      checked={nationality === "Indian"}
                      onChange={(e) => setNationality(e.target.value)}
                      name="nationality"
                      className="mr-2"
                    />
                    Indian
                  </label>
                </div>
              </div>

              <div className="my-2">
                <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
                />
              </div>

              <div className="my-2">
                <label className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">
                  Upload Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={Image}
                  className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
                />
              </div>

              {/* ✅ Submit button */}
              <button
                type="submit"
                className="px-4 py-2 bg-yellow-500 rounded-md text-black text-sm sm:text-lg shadow-md hover:bg-yellow-600 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div> 
    </>
  );
}
