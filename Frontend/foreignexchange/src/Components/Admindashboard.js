import { Link, Outlet } from 'react-router-dom';

export default function Admindashboard() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 h-[calc(100vh-2rem)] w-full max-w-[20rem] p-4 shadow-xl shadow-blue-gray-900/5">
        <div className="mb-2 p-4">
          <h5 className="text-xl font-semibold text-gray-900">Admin Dashboard</h5>
        </div>
        <nav className="flex flex-col gap-1 p-2">
          <Link to="/Admindashboard/Addcategory" className="p-3 hover:bg-blue-100 rounded">Add Category</Link>
          <Link to="/Admindashboard/Viewsellers" className="p-3 hover:bg-blue-100 rounded">View Sellers</Link>
          <Link to="/Admindashboard/Viewusers" className="p-3 hover:bg-blue-100 rounded">View Users</Link>
          <Link to="/Admindashboard/Viewtransactions" className="p-3 hover:bg-blue-100 rounded">View Transactions</Link>
          <Link to="/Admindashboard/Viewfeedback" className="p-3 hover:bg-blue-100 rounded">View Feedback</Link>
          <Link to="/" className="p-3 hover:bg-blue-100 rounded">Logout</Link>
          {/* Add more links here */}
        </nav>
      </div>

      {/* Main content area */}
      <div className="flex-1 p-6">
        <Outlet /> {/* <-- This is where nested components like <Books /> appear */}
      </div>
    </div>
  );
}
