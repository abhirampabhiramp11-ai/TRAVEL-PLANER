import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [stats, setStats] = useState({
    packages: 0,
    bookings: 0,
    users: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const packages = await axios.get("http://localhost:4000/all-packages");
      const bookings = await axios.get("http://localhost:4000/booking-history");
      const users = await axios.get("http://localhost:4000/all-users");
      setStats({
        packages: packages.data.length,
        bookings: bookings.data.length,
        users: users.data.length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        🛠️ Admin Dashboard
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
        <div className="bg-blue-600 text-white p-6 rounded-xl shadow text-center">
          <p className="text-5xl font-bold mb-2">{stats.packages}</p>
          <p className="text-lg">Total Packages</p>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-xl shadow text-center">
          <p className="text-5xl font-bold mb-2">{stats.bookings}</p>
          <p className="text-lg">Total Bookings</p>
        </div>
        <div className="bg-purple-600 text-white p-6 rounded-xl shadow text-center">
          <p className="text-5xl font-bold mb-2">{stats.users}</p>
          <p className="text-lg">Total Users</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <button
          onClick={() => navigate("/admin/packages")}
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center"
        >
          <p className="text-4xl mb-3">📦</p>
          <p className="text-xl font-bold text-gray-800">Manage Packages</p>
          <p className="text-gray-500 text-sm mt-1">
            Add, Edit, Delete Packages
          </p>
        </button>
        <button
          onClick={() => navigate("/admin/bookings")}
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center"
        >
          <p className="text-4xl mb-3">📋</p>
          <p className="text-xl font-bold text-gray-800">Manage Bookings</p>
          <p className="text-gray-500 text-sm mt-1">View All Bookings</p>
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;