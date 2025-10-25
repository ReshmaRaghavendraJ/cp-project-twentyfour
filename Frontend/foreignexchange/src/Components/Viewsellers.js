import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewsellers() {
  const [sellerlist, setSellerlist] = useState([]);

  useEffect(() => {
    displayallsellers();
  }, []);

  function displayallsellers() {
    axios
      .get("http://localhost:8080/displayallsellers")
      .then((res) => {
        setSellerlist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <>
      <div className="container mx-auto p-6">
        <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Sellers List
        </h2>

        {sellerlist.length === 0 ? (
          <p className="text-center text-gray-500">No sellers added yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sellerlist.map((item) => (
              <div
                key={item.emailid}
                className="bg-white dark:bg-gray-800 border border-yellow-500 rounded-xl shadow-md p-4 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={item.pic}
                  alt="Seller"
                  className="w-24 h-24 rounded-full border-2 border-yellow-400 object-cover mb-3"
                />
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">{item.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                  📍 {item.address}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                  ✉️ {item.emailid}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                  🌍 {item.nationality}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                  📞 {item.phoneno}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
