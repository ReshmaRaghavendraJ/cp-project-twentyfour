import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewusers1() {
  const [userslist, setUserslist] = useState([]);
  const selrid = sessionStorage.getItem("selrid");

  useEffect(() => {
    displaytransactions();
  }, []);

  function displaytransactions() {
    axios
      .get(`http://localhost:8080/displaytransactions/${selrid}`)
      .then((res) => setUserslist(res.data))
      .catch((err) => toast.error(err.response?.data || "Failed to fetch users"));
  }

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white drop-shadow-md">
        👥 View Users
      </h2>

      {userslist.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No Users found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userslist.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-yellow-300 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              {/* User Picture */}
              <div className="flex justify-center mb-4">
                {item.user3?.pic ? (
                  <img
                    src={item.user3.pic}
                    alt={item.user3.name}
                    className="w-20 h-20 rounded-full border-4 border-yellow-400 object-cover shadow-md"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center text-white font-bold text-2xl shadow-md">
                    {item.user3?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
              </div>

              {/* User Info */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-blue-600 dark:text-yellow-400 mb-1">
                  {item.user3?.username || "N/A"}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">📧 {item.user3?.emailid}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">📞 {item.user3?.phoneno}</p>
              </div>

              {/* Optional: Role or Status Badge */}
              <div className="mt-4 flex justify-center">
                <span className="px-4 py-1 bg-gradient-to-r from-yellow-200 to-yellow-400 text-yellow-800 rounded-full text-sm font-semibold shadow-sm">
                  Buyer
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
