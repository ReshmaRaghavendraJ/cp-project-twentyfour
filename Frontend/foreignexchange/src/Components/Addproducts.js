import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Addproducts() {
  const [productname, setProductname] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [prodimg, setProdimg] = useState("");
  const[selectedcategory,setSelectedcategory]=useState('');
  const selrid=sessionStorage.getItem('selrid');
  const[categorylist,setCategorylist]=useState([]);

  useEffect(()=>{
    displayallcategory();
  },[])


  const Image = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => setProdimg(reader.result);
  };

  const addproducts = (e) => {
    e.preventDefault();
    if (!productname || !price || !prodimg || !description) {
      toast.error("Please fill all fields");
      return;
    }

    const obj = { productname, price, prodimg, description,selectedcategory};

    axios
      .post(`http://localhost:8080/addproducts/${selectedcategory}/${selrid}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  };

  const clearAll = () => {
    setProductname("");
    setDescription("");
    setPrice("");
    setProdimg("");
  };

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


  return (
    <div className="my-5 max-w-2xl mx-auto bg-white dark:bg-gray-800 p-6 rounded-md shadow-md">
      <h1 className="text-2xl font-bold text-center mb-4 text-gray-900 dark:text-white">
        Add Products To Sell
      </h1>
      <form onSubmit={addproducts}>
        <div className="my-2">
                <label htmlFor="userType" className="text-sm sm:text-md font-bold text-gray-700 dark:text-gray-300">Select User Type</label>
                <select 
                  id="userType"
                  className="block w-full border border-yellow-500 outline-emerald-800 px-2 py-2 text-sm sm:text-md rounded-md my-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={selectedcategory}
                  onChange={(e) => setSelectedcategory(e.target.value)}
                  required
                >
                  <option value="">--Choose Options--</option>
                  {categorylist.map((item) => (
                    <option key={item.categoryid} value={item.categoryid}>{item.category}</option>
                  ))}
                </select>
        


          <label className="font-bold text-gray-700 dark:text-gray-300">Product Name</label>
          <input
            type="text"
            value={productname}
            onChange={(e) => setProductname(e.target.value)}
            className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
          />
        </div>

        <div className="my-2">
          <label className="font-bold text-gray-700 dark:text-gray-300">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
          />
        </div>

        <div className="my-2">
          <label className="font-bold text-gray-700 dark:text-gray-300">Description</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
          />
        </div>

        <div className="my-2">
          <label className="font-bold text-gray-700 dark:text-gray-300">Upload Product Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={Image}
            className="block w-full border border-yellow-500 px-2 py-2 rounded-md my-2"
          />
          {prodimg && <img src={prodimg} alt="Preview" className="my-2 w-32 h-32 object-cover rounded-md" />}
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-yellow-500 rounded-md text-black text-lg shadow-md hover:bg-yellow-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
