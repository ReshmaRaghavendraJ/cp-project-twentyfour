import { useState } from "react";
import { Link } from "react-router-dom";


export default function Navbarss() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);


  return (
    <>
      <header className="flex border-b py-4 px-4 sm:px-10 bg-yellow-400 font-sans min-h-[70px] tracking-wide relative z-50">
        <div className="flex flex-wrap items-center gap-4 w-full">
          <h3 className="text-2xl font-semibold text-red-500">
            Foreign Student Exchange Platform for Sustainable Living
          </h3>

          <div className="lg:flex lg:flex-auto lg:ml-12">
            <ul className="lg:flex lg:gap-x-8 space-y-2 lg:space-y-0">
              <li>
                <Link
                  to="/"
                  className="hover:text-white text-gray-600 block font-bold text-[15px]"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/About"
                  className="hover:text-white text-gray-600 block font-bold text-[15px]"
                >
                  About
                </Link>
              </li>

              {/* ---------- Register Dropdown ---------- */}
              <li className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="hover:text-white text-gray-600 block font-bold text-[15px] focus:outline-none"
                >
                  Register ▾
                </button>

                {isDropdownOpen && (
                  <div className="absolute z-50 mt-2 w-40 rounded-md shadow-lg bg-white border border-gray-200">
                    <div
                      className="py-1 text-gray-700 text-sm"
                      role="menu"
                      aria-orientation="vertical"
                    >
                      <Link
                        to="/Registeruser"
                        className="block px-4 py-2 hover:bg-gray-100"
                        role="menuitem"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Register User
                      </Link>
                      <Link
                        to="/Registerseller"
                        className="block px-4 py-2 hover:bg-gray-100"
                        role="menuitem"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        Register Seller
                      </Link>
                    </div>
                  </div>
                )}
              </li>

              <li>
                <Link
                  to="/Login"
                  className="hover:text-white text-gray-600 block font-bold text-[15px]"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/Contact"
                  className="hover:text-white text-gray-600 block font-bold text-[15px]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
