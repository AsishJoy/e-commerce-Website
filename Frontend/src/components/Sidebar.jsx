import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState("");

  useEffect(() => {
    setActive(location.pathname);
  }, [location]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const menuItems = [
    { name: "Products", path: "/user" },
    { name: "Cart", path: "/user/cart" },
    { name: "Wishlist", path: "/user/wishlist" },
    { name: "Orders", path: "/user/orders" },
    { name: "Profile", path: "/user/profile" },
  ];

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-xl p-6 flex flex-col justify-between border-r">

        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            🛍 My Account
          </h2>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-lg font-medium transition duration-200 ${
                  active === item.path
                    ? "bg-green-100 text-green-700"
                    : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="mt-6 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
        >
          Logout
        </button>

      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-10">
        <div className="bg-white p-8 rounded-xl shadow-md">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Welcome Back 👋
          </h1>
          <p className="text-gray-600">
            Select a section from the sidebar to manage your account.
          </p>
        </div>
      </div>

    </div>
  );
}
