import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewfeedback1() {
  const [feedbackList, setFeedbackList] = useState([]);
  const selrid = sessionStorage.getItem("selrid");

  useEffect(() => {
    displayfeedback();
  }, []);

  const displayfeedback = () => {
    axios
      .get(`http://localhost:8080/displayfeedback/${selrid}`)
      .then((res) => setFeedbackList(res.data))
      .catch((err) => toast.error(err.response?.data));
  };

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
        📝 User Feedback
      </h2>

      {feedbackList.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No feedback available.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {feedbackList.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 border border-yellow-400 hover:shadow-2xl transition-transform transform hover:-translate-y-1"
            >
              {/* Product Image */}
              {item.products4?.prodimg ? (
                <img
                  src={item.products4.prodimg}
                  alt={item.products4.productname}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 mb-4">
                  No Image
                </div>
              )}

              {/* Product Name */}
              <h3 className="text-xl font-bold text-yellow-700 mb-2 text-center">
                {item.products4?.productname}
              </h3>

              {/* Seller Info */}
              <div className="flex items-center mt-2 mb-2">
                {item.products4?.seller1?.pic ? (
                  <img
                    src={item.products4.seller1.pic}
                    alt={item.products4.seller1.name}
                    className="w-12 h-12 rounded-full border-2 border-green-500 object-cover mr-3"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-bold mr-3">
                    {item.products4?.seller1?.name?.charAt(0).toUpperCase() || "S"}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                    Seller: {item.products4?.seller1?.name || "N/A"}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    📧 {item.products4?.seller1?.emailid}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    📞 {item.products4?.seller1?.phoneno}
                  </p>
                </div>
              </div>

              {/* Buyer Info */}
              <div className="flex items-center mt-2 mb-2">
                {item.user2?.pic ? (
                  <img
                    src={item.user2.pic}
                    alt={item.user2.name}
                    className="w-12 h-12 rounded-full border-2 border-blue-500 object-cover mr-3"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 font-bold mr-3">
                    {item.user2?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-blue-600 dark:text-yellow-400">
                    Buyer: {item.user2?.username || "N/A"}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    📧 {item.user2?.emailid}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    📞 {item.user2?.phoneno}
                  </p>
                </div>
              </div>

              {/* Feedback Comment */}
              <p className="mt-3 text-gray-700 dark:text-gray-300">{item.comment}</p>

              {/* Star Rating */}
              <div className="flex justify-center mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    style={{
                      color: star <= item.ratings ? "gold" : "gray",
                      fontSize: "25px",
                    }}
                  >
                    &#9733;
                  </span>
                ))}
              </div>

              {/* Feedback Date */}
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
                {item.feedbackdate
                  ? new Date(item.feedbackdate).toLocaleDateString("en-IN")
                  : ""}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
