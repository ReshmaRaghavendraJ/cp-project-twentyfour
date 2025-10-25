import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewproducts() {
  const [productlist, setProductlist] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [amount, setAmount] = useState('');
  const usrid = sessionStorage.getItem("usrid");

  useEffect(() => {
    displayAllProducts();
  }, []);

  const displayAllProducts = () => {
    axios
      .get("http://localhost:8080/displayallproducts")
      .then((res) => setProductlist(res.data))
      .catch((err) =>
        toast.error(err.response?.data || "Failed to fetch products")
      );
  };

  const openModal = (product) => {
    setSelectedProduct(product);
    setAmount(product.price); // default amount = product price
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setAmount('');
  };

  const buyProduct = () => {
    if (!selectedProduct) return;
    if (!amount || isNaN(amount)) {
      toast.error("Please enter a valid amount");
      return;
    }

    const obj = { amount };

    axios
      .post(`http://localhost:8080/Buyproducts/${usrid}/${selectedProduct.productid}`, obj)
      .then((res) => {
        toast.success(res.data);
        closeModal();
      })
      .catch((err) => toast.error(err.response?.data));
  };

  return (
    <div className="my-8 px-6">
      <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white mb-8">
        🛍️ Products List
      </h2>

      {productlist.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No products added yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-cols-3 gap-8">
          {productlist.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 border border-yellow-400 rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 p-5"
            >
              {/* Product Image */}
              {item.prodimg ? (
                <img
                  src={item.prodimg}
                  alt={item.productname}
                  className="w-full h-52 object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="w-full h-52 bg-gray-200 rounded-lg mb-4 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Product Info */}
              <h3 className="text-xl font-semibold text-red-800 mb-1 text-center">
                {item.productname}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 italic mb-1 text-center">
                Category: {item?.category1?.category || "N/A"}
              </p>
              <p className="text-center text-gray-700 dark:text-gray-200 mb-2">
                {item.description}
              </p>
              <p className="text-center text-yellow-600 font-bold text-lg mb-2">
                ₹ {item.price}
              </p>
              <p
                className={`text-center font-semibold mb-4 ${
                  item.status === "Available"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                Status: {item.status || "N/A"}
              </p>

              {/* Seller Info */}
              <div className="border-t border-gray-300 pt-3 mt-3 text-center">
                <h4 className="text-lg font-semibold text-blue-900 dark:text-yellow-400 mb-2">
                  Seller Details
                </h4>
                {item.seller1?.pic ? (
                  <img
                    src={item.seller1.pic}
                    alt="Seller"
                    className="w-20 h-20 object-cover rounded-full border-2 border-yellow-500 mb-2 mx-auto"
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 mb-2 mx-auto">
                    No Image
                  </div>
                )}
                <p className="text-md font-bold text-gray-800 dark:text-white">
                  {item.seller1?.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  📞 {item.seller1?.phoneno}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  ✉️ {item.seller1?.emailid}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  📍 {item.seller1?.address}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  🌎 {item.seller1?.nationality}
                </p>
              </div>

              {/* Buy Button */}
              <div className="text-center mt-3">
                <button
                  className="px-4 py-2 bg-yellow-500 rounded-md text-white text-sm sm:text-lg shadow-md font-bold hover:bg-yellow-600 transition"
                  onClick={() => openModal(item)}
                >
                  Buy Product
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-full max-w-md shadow-xl">
            <h3 className="text-xl font-bold mb-4 text-center">
              Enter your amount to purchase
            </h3>
            <p className="text-center mb-4">
              Buying:{" "}
              <span className="font-semibold text-yellow-600">
                {selectedProduct.productname}
              </span>
              <br />
              Default Price: ₹{selectedProduct.price}
            </p>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-blue-400 px-4 py-2 rounded-md mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <div className="flex justify-end gap-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={buyProduct}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
