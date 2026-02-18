import React from "react";
import { useNavigate } from "react-router-dom";
import { Package, Users, ShoppingCart } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Products",
      path: "/admin/dashboard/products",
      description: "Manage and monitor all products",
      icon: <Package size={32} />,
    },
    {
      title: "Users",
      path: "/admin/dashboard/users",
      description: "View and control registered users",
      icon: <Users size={32} />,
    },
    {
      title: "Orders",
      path: "/admin/dashboard/orders",
      description: "Track and manage customer orders",
      icon: <ShoppingCart size={32} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900 p-10">

      {/* Header Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white tracking-wide">
          Admin Control Center
        </h1>
        <p className="text-gray-400 mt-3">
          Manage your system efficiently from one place.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => navigate(card.path)}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:border-indigo-500 group"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600/20 text-indigo-400 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              {card.icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-semibold text-white">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 mt-3 text-sm">
              {card.description}
            </p>

            {/* Bottom Arrow */}
            <div className="mt-6 text-indigo-400 font-medium text-sm group-hover:translate-x-2 transition-transform duration-300">
              Open →
            </div>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Dashboard;
