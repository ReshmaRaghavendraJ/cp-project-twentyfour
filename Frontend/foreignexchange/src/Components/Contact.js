import Navbarss from "./Navbarss";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <>
      <Navbarss />

      {/* Hero Section */}
      <section className="bg-green-400 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          We're here to help! Reach out to us using the contact details below.
        </p>
      </section>

      {/* Contact Details */}
      <section className="py-16 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Phone */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg flex flex-col items-center text-center hover:shadow-2xl transition">
            <FaPhoneAlt className="text-yellow-500 text-4xl mb-4" />
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Phone</h3>
            <p className="text-gray-600 dark:text-gray-300">+91 98765 43210</p>
          </div>

          {/* Email */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg flex flex-col items-center text-center hover:shadow-2xl transition">
            <FaEnvelope className="text-yellow-500 text-4xl mb-4" />
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Email</h3>
            <p className="text-gray-600 dark:text-gray-300">support@yourdomain.com</p>
          </div>

          {/* Address */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg flex flex-col items-center text-center hover:shadow-2xl transition">
            <FaMapMarkerAlt className="text-yellow-500 text-4xl mb-4" />
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">Address</h3>
            <p className="text-gray-600 dark:text-gray-300">
              123, Main Street, City Name, State, India
            </p>
          </div>
        </div>
      </section>

      {/* Optional Map Section */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31503.12345!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670f!2sCity%20Center!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            allowFullScreen=""
            loading="lazy"
            className="rounded-2xl shadow-lg"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Your Platform Name. All rights reserved.</p>
      </footer>
    </>
  );
}
