import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const loadCart = () => {
    API.get("/user/cart")
      .then((res) => setCart(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = (id) => {
    API.delete(`/user/cart/${id}`).then(() => loadCart());
  };

  const handlePlaceOrderClick = () => setShowForm(true);

  const validatePhone = (number) => /^[0-9]{10}$/.test(number);

  const handlePhoneChange = (value) => {
    setPhone(value.replace(/\D/, ""));
    setPhoneError(validatePhone(value) ? "" : "Phone must be 10 digits");
  };

  const confirmOrder = () => {
    if (!address || !phone) return alert("Please fill all details");
    if (!validatePhone(phone)) return alert("Please enter a valid 10-digit phone number");

    API.post("/user/order", { address, phone })
      .then(() => {
        alert("Order placed successfully");
        setShowForm(false);
        setAddress("");
        setPhone("");
        setPhoneError("");
        loadCart();
      })
      .catch((err) => console.log(err));
  };

  const calculateTotal = () =>
    cart.reduce((acc, item) => acc + (item.productId?.price || 0), 0);

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-gray-100">
      <h1 className="text-4xl font-bold text-center mb-6">My Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-400 text-center mt-20">Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="bg-gray-800 rounded-xl shadow p-4 flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg font-semibold">{item.productId?.title}</h2>
                <p className="text-gray-400">₹{item.productId?.price}</p>
              </div>

              <button
                onClick={() => removeItem(item._id)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg transition-colors duration-200"
              >
                Remove
              </button>
            </div>
          ))}

          {/* TOTAL AMOUNT */}
          <div className="flex justify-between items-center bg-gray-800 rounded-xl shadow p-4 mt-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-xl font-bold">₹{calculateTotal()}</span>
          </div>

          {/* PLACE ORDER BUTTON */}
          {!showForm && (
            <div className="text-center mt-6">
              <button
                onClick={handlePlaceOrderClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200"
              >
                Place Order
              </button>
            </div>
          )}

          {/* DELIVERY FORM */}
          {showForm && (
            <div className="mt-6 bg-gray-800 rounded-xl shadow p-6 max-w-md mx-auto">
              <h2 className="text-2xl font-semibold mb-4">Delivery Details</h2>

              <input
                type="text"
                placeholder="Enter Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="border border-gray-700 p-3 w-full mb-4 rounded-lg bg-gray-900 text-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-500"
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                maxLength={10}
                onChange={(e) => handlePhoneChange(e.target.value)}
                className="border border-gray-700 p-3 w-full mb-1 rounded-lg bg-gray-900 text-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-500"
              />
              {phoneError && <p className="text-red-500 text-sm mb-3">{phoneError}</p>}

              <button
                onClick={confirmOrder}
                disabled={!!phoneError || !address || !phone}
                className={`w-full py-3 rounded-xl font-semibold text-white transition-colors duration-200 ${
                  !!phoneError || !address || !phone
                    ? "bg-gray-600 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                Confirm Order
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
