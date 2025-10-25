import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Approvebid() {
  const [transactionlist, setTransactionlist] = useState([]);
  const selrid = sessionStorage.getItem("selrid");

  useEffect(() => {
    displaytransactions();
  }, []);

  function displaytransactions() {
    axios
      .get(`http://localhost:8080/displaytransactions/${selrid}`)
      .then((res) => setTransactionlist(res.data))
      .catch((err) =>
        toast.error(err.response?.data || "Failed to fetch transactions")
      );
  }

  function approveproducts(id) {
    axios
      .put(`http://localhost:8080/approveproducts/${id}`)
      .then((res) => {
        toast.success(res.data);
        displaytransactions(); // Refresh after approval
      })
      .catch((err) => toast.error(err.response?.data || "Error updating"));
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-900 dark:text-white">
        💳 Transactions
      </h2>

      {transactionlist.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No transactions found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {transactionlist.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 border border-yellow-400 hover:shadow-2xl transition-transform transform hover:-translate-y-1"
            >
              {/* Product Image */}
              {item.products5?.prodimg ? (
                <img
                  src={item.products5.prodimg}
                  alt={item.products5.productname}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 mb-4">
                  No Image
                </div>
              )}

              {/* Product Name */}
              <h3 className="text-xl font-bold text-yellow-700 mb-2 text-center">
                {item.products5?.productname}
              </h3>

              {/* Buyer Details */}
              <div className="flex items-center justify-center mt-2">
                {item.user3?.pic ? (
                  <img
                    src={item.user3.pic}
                    alt={item.user3.name}
                    className="w-16 h-16 rounded-full border-2 border-yellow-500 object-cover mr-3"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-bold mr-3">
                    {item.user3?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
                <div>
                  <p className="text-lg font-semibold text-blue-600 dark:text-yellow-400">
                    {item.user3?.username}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    📧 {item.user3?.emailid}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    📞 {item.user3?.phoneno}
                  </p>
                </div>
              </div>

              {/* Amount */}
              <div className="flex justify-between items-center mt-4">
                <p className="font-bold text-green-700 dark:text-green-400">
                  ₹ {item.amount}
                </p>
              </div>

              {/* Approve Button or Status */}
              {item.status === "Pending" ? (
                <div className="text-center mt-4">
                  <button
                    className="px-5 py-2 bg-green-600 rounded-lg text-white font-semibold shadow-md hover:bg-green-700 transition"
                    onClick={() => approveproducts(item.transactionid)}
                  >
                    Approve
                  </button>
                </div>
              ) : (
                <div className="mt-4 text-center">
                  <span
                    className={`px-4 py-1 rounded-full text-sm font-semibold ${
                      item.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Sold out"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
