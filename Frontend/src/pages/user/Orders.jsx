import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    API.get("/user/orders")
      .then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  const calculateTotal = (items) =>
    items.reduce((acc, item) => acc + (item.productId?.price || 0) * (item.quantity || 1), 0);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-500 text-gray-900";
      case "shipped":
        return "bg-blue-500 text-gray-100";
      case "delivered":
        return "bg-green-500 text-gray-100";
      case "cancelled":
        return "bg-red-500 text-gray-100";
      default:
        return "bg-gray-600 text-gray-100";
    }
  };

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      await API.put(`/user/orders/${orderId}/cancel`);
      alert("Order cancelled successfully");
      fetchOrders();
    } catch (err) {
      console.log(err);
      alert("Failed to cancel order");
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-center">My Orders</h1>

      {loading ? (
        <p className="text-gray-400 text-center mt-20">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-400 text-center mt-20">You have no orders yet</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col hover:shadow-2xl transition-shadow duration-300">
              
              {/* Order Header */}
              <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                <span className={`px-3 py-1 rounded-full font-semibold text-sm ${getStatusStyle(order.status)}`}>
                  {order.status}
                </span>
                <span className="text-gray-400 text-sm">
                  {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : ""}
                </span>
              </div>

              {/* Delivery Info */}
              <div className="bg-gray-700 rounded-xl p-3 mb-4">
                <p className="text-gray-200"><span className="font-semibold">Address:</span> {order.address}</p>
                <p className="text-gray-200"><span className="font-semibold">Phone:</span> {order.phone}</p>
              </div>

              {/* Items Timeline */}
              <div className="mb-4">
                <p className="font-semibold text-gray-100 mb-2">Items in this order:</p>
                <div className="space-y-3">
                  {order.items?.map((item, idx) => (
                    <div key={item._id} className="flex justify-between items-center bg-gray-700 p-3 rounded-xl">
                      <div>
                        <p className="text-gray-100 font-medium">{item.productId?.title || "Product"}</p>
                        <p className="text-gray-400 text-sm">₹{item.productId?.price} × {item.quantity}</p>
                      </div>
                      <p className="text-gray-100 font-semibold">
                        ₹{(item.productId?.price || 0) * (item.quantity || 1)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer: Total & Cancel */}
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-700 flex-wrap gap-2">
                <span className="text-lg font-semibold text-gray-100">Total: ₹{order.totalAmount || calculateTotal(order.items || [])}</span>
                
                {order.status?.toLowerCase() === "pending" && (
                  <button
                    onClick={() => cancelOrder(order._id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
