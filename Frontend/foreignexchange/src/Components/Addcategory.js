import { useEffect, useState } from "react";
import axios from 'axios';
import {toast} from 'react-toastify';

export default function Addcategory() {
  const [category, setCategory] = useState("");
  const [categorylist, setCategorylist] = useState([]);

  useEffect(()=>{
    displayallcategory();
  },[])

  function addcategory()
  {
    const obj={category};
      axios
      .post("http://localhost:8080/addcategory",obj)
      .then((res)=>{
        toast.success(res.data);
        displayallcategory();
        clearAll();
      })
      .catch((err)=>{
        toast.error(err.response.data);
      });
  }

  function displayallcategory()
  {
       axios
      .get("http://localhost:8080/displayallcategory")
      .then((res)=>{
        setCategorylist(res.data);
      })
      .catch((err)=>{
        toast.error(err.response.data);
      });
  }

  function clearAll()
  {
      setCategory("");
  }

  return (
    <>
      <div className="my-10 flex flex-col md:flex-row justify-center gap-8 px-6">

        {/* ------------ Left Div (Form) ------------ */}
        <div className="w-full md:w-1/2 shadow-md dark:shadow-white bg-white dark:bg-gray-800 border border-yellow-500 rounded-md p-6">
          <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Add Category
          </h1>

          <form>
            <div className="my-2">
              <label
                htmlFor="name"
                className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300"
              >
                Category Name
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                name="name"
                className="block w-full border border-yellow-500 outline-emerald-800 px-2 py-2 text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                id="name"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-yellow-500 rounded-md text-black text-sm sm:text-lg shadow-md hover:bg-yellow-600 transition"
              onClick={addcategory}
            >
              Submit
            </button>
          </form>
        </div>

        {/* ------------ Right Div (Table) ------------ */}
        <div className="w-full md:w-1/2 shadow-md dark:shadow-white bg-white dark:bg-gray-800 border border-yellow-500 rounded-md p-6 overflow-x-auto">
          <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Category List
          </h2>

          <table className="w-full border border-gray-400 text-center">
            <thead>
              <tr className="bg-yellow-100">
                <th className="border px-2 py-1">Category ID</th>
                <th className="border px-2 py-1">Category Name</th>
              </tr>
            </thead>
            <tbody>
              {categorylist.length === 0 ? (
                <tr>
                  <td colSpan="2" className="py-2 text-gray-500">
                    No categories added yet
                  </td>
                </tr>
              ) : (
                categorylist.map((item) => (
                  <tr key={item.categoryid}>
                    <td className="border px-2 py-1">{item.categoryid}</td>
                    <td className="border px-2 py-1">{item.category}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
