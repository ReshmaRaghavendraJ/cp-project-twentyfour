import { Link, Outlet } from 'react-router-dom';

export default function Userdashboard() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="relative flex flex-col bg-clip-border rounded-xl bg-white text-gray-700 h-[calc(100vh-2rem)] w-full max-w-[20rem] p-4 shadow-xl shadow-blue-gray-900/5">
        <div className="mb-2 p-4">
          <h5 className="text-xl font-semibold text-gray-900">User Dashboard</h5>
        </div>
        <nav className="flex flex-col gap-1 p-2">
          <Link to="/Userdashboard/Viewproducts" className="p-3 hover:bg-blue-100 rounded">View Products & Apply to Buy</Link>
          <Link to="/Userdashboard/Postfeedback" className="p-3 hover:bg-blue-100 rounded">Post Feedback</Link>
          {/* <Link to="/Userdashboard/Chat1" className="p-3 hover:bg-blue-100 rounded">Chat</Link> */}
          <Link to="/Userdashboard/Updatepaswd" className="p-3 hover:bg-blue-100 rounded">Update Password</Link>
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
