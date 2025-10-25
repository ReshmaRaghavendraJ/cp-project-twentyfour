import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Postfeedback() {
  const [transactionList, setTransactionList] = useState([]);
  const usrid = sessionStorage.getItem("usrid");
  const [ratings, setRatings] = useState(0);
  const [comment, setComment] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch user transactions
  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = () => {
    axios
      .get(`http://localhost:8080/gettransactions/${usrid}`)
      .then((res) => setTransactionList(res.data))
      .catch((err) => toast.error(err.response?.data));
  };

  // Modal handlers
  const openModal = (product) => {
    setSelectedProduct(product);
    setRatings(0);
    setComment("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setRatings(0);
    setComment("");
  };

  // Post feedback
  const postFeedback = () => {
    if (!ratings) {
      toast.error("Please provide a rating!");
      return;
    }

    const obj = { comment, ratings };
    axios
      .post(
        `http://localhost:8080/postfeedback/${selectedProduct.products5.productid}/${usrid}`,
        obj
      )
      .then((res) => {
        toast.success(res.data);
        closeModal();
      })
      .catch((err) => toast.error(err.response?.data));
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        💳 Your Transactions
      </h2>

      {transactionList.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No transactions found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {transactionList.map((item, index) => (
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

              {/* Seller Info */}
              <div className="flex items-center mt-2 mb-2">
                {item.products5?.seller1?.pic ? (
                  <img
                    src={item.products5.seller1.pic}
                    alt={item.products5.seller1.name}
                    className="w-12 h-12 rounded-full border-2 border-green-500 object-cover mr-3"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-bold mr-3">
                    {item.products5?.seller1?.name?.charAt(0).toUpperCase() || "S"}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                    Seller: {item.products5?.seller1?.name || "N/A"}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    📧 {item.products5?.seller1?.emailid}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    📞 {item.products5?.seller1?.phoneno}
                  </p>
                </div>
              </div>

              {/* Amount & Date */}
              <div className="flex justify-between items-center mt-4">
                <p className="font-bold text-green-700 dark:text-green-400">
                  ₹ {item.amount}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Date:{" "}
                  {item.transactiondate
                    ? new Date(item.transactiondate).toLocaleDateString("en-IN")
                    : "—"}
                </p>
              </div>

              {/* Status */}
              <div className="mt-3 text-center">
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

              {/* Post Feedback Button */}
              <div className="mt-4 text-center">
                <button
                  onClick={() => openModal(item)}
                  className="px-5 py-2 bg-green-600 rounded-lg text-white font-semibold shadow-md hover:bg-green-700 transition"
                >
                  Post Feedback
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Feedback Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 overflow-auto">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-md shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-center">Enter Feedback</h3>
            <p className="text-center mb-4 text-yellow-600 font-semibold">
              {selectedProduct.products5.productname}
            </p>

            <label className="block mb-2 font-semibold">Your Comments</label>
            <textarea
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border border-blue-400 px-4 py-2 rounded-md mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <label className="block mb-2 font-semibold">Rating</label>
            <div className="flex mb-4 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  style={{
                    cursor: "pointer",
                    color: star <= ratings ? "gold" : "gray",
                    fontSize: "40px",
                    transition: "0.2s",
                  }}
                  onClick={() => setRatings(star)}
                >
                  &#9733;
                </span>
              ))}
            </div>

            <div className="flex justify-end gap-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={postFeedback}
                className={`px-4 py-2 rounded-md text-white ${
                  comment && ratings ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 cursor-not-allowed"
                }`}
                disabled={!comment || !ratings}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
