import { useEffect } from "react";
import API from "../../services/api";
import { useNavigate, Outlet } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        await API.get("/admin/dashboard");
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900">

      {/* Glass Navbar */}
      <header className="backdrop-blur-xl bg-white/10 border-b border-white/20 px-10 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-white tracking-wide">
          Admin Overview
        </h1>

        <button
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-semibold transition shadow-lg"
        >
          Logout
        </button>

      </header>

      <div className="p-10">

        {/* Glass Quick Actions */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 mb-10">

          <h2 className="text-xl font-bold text-white mb-6">
            Quick Actions
          </h2>

          <div className="flex flex-wrap gap-4">

            <button
              onClick={() => navigate("product")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
            >
              Add Product
            </button>

            <button
              onClick={() => navigate("products")}
              className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
            >
              View Products
            </button>

            <button
              onClick={() => navigate("users")}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
            >
              Manage Users
            </button>

            <button
              onClick={() => navigate("orders")}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl font-medium transition shadow-md"
            >
              Track Orders
            </button>

          </div>
        </div>

        {/* Nested Pages Render Here */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-xl">
          <Outlet />
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
