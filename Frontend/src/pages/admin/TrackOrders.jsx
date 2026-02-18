import { useEffect, useState } from "react";
import API from "../../services/api";

export default function TrackOrders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    API.get("/admin/orders")
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  };

  const updateStatus = async (id, status) => {
    await API.put(`/admin/order/${id}`, { status });
    fetchOrders();
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-600/20 text-yellow-400 border border-yellow-500/30";
      case "shipped":
        return "bg-blue-600/20 text-blue-400 border border-blue-500/30";
      case "delivered":
        return "bg-green-600/20 text-green-400 border border-green-500/30";
      case "cancelled":
        return "bg-red-600/20 text-red-400 border border-red-500/30";
      default:
        return "bg-gray-600/20 text-gray-400 border border-gray-500/30";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900 p-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-white">
          Orders
        </h2>

        <span className="bg-indigo-600/20 text-indigo-400 px-4 py-1 rounded-full text-sm font-semibold border border-indigo-500/30">
          Total: {orders.length}
        </span>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading orders...</p>
      ) : (

        <div className="overflow-x-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl">

          <table className="min-w-full text-sm text-left text-gray-300">

            <thead className="bg-white/5 text-gray-400 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>

              {orders.map(o => (
                <tr
                  key={o._id}
                  className="border-t border-white/10 hover:bg-white/5 transition"
                >

                  <td className="px-6 py-4 font-medium text-white">
                    {o.userId?.name || "User"}
                  </td>

                  <td className="px-6 py-4 font-semibold text-indigo-400">
                    ₹{o.totalAmount}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(o.status)}`}
                    >
                      {o.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-gray-400">
                    {o.createdAt
                      ? new Date(o.createdAt).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="px-6 py-4">
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                      className="bg-white/10 border border-white/20 text-white rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition backdrop-blur-md shadow-md"
                    >
                      <option value="pending" className="bg-gray-800 text-white">Pending</option>
                      <option value="shipped" className="bg-gray-800 text-white">Shipped</option>
                      <option value="delivered" className="bg-gray-800 text-white">Delivered</option>
                      <option value="cancelled" className="bg-gray-800 text-white">Cancelled</option>
                    </select>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        </div>

      )}

    </div>
  );
}
