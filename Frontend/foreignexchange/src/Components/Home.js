import Navbarss from "./Navbarss";

export default function Home() {
  return (
    <>
      <Navbarss />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-100 to-orange-500 text-black h-screen flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Welcome to Our Platform
        </h1>
        <p className="text-lg md:text-2xl mb-6 drop-shadow-md">
          Explore products, transactions, and feedback with ease!
        </p>
        <button className="bg-white text-yellow-600 font-bold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition">
          Get Started
        </button>
      </section>

      {/* Features / Highlights */}
      <section className="py-16 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <h3 className="text-xl font-bold mb-2 text-yellow-600">Transactions</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              View and approve transactions easily with detailed info.
            </p>
            <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
              View Transactions
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <h3 className="text-xl font-bold mb-2 text-yellow-600">Products</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Browse products, see seller info, and post feedback.
            </p>
            <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
              View Products
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <h3 className="text-xl font-bold mb-2 text-yellow-600">Feedback</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Check user feedback and ratings for better decisions.
            </p>
            <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
              View Feedback
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Your Platform Name. All rights reserved.</p>
      </footer>
    </>
  );
}
