import { useEffect, useState } from "react";
import API from "../../services/api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [qty, setQty] = useState({});

  useEffect(() => {
    API.get("/user/products").then(res => setProducts(res.data));
  }, []);

  const handleQty = (id, value) => {
    if (value < 1) return;
    setQty({ ...qty, [id]: Number(value) });
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6 text-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl hover:bg-gray-700 transition-all duration-300"
          >
            {/* Product Info */}
            <div className="flex flex-col flex-1 p-5">
              <h2 className="text-lg font-semibold truncate">{p.title}</h2>
              <p className="text-gray-400 text-sm mb-1">{p.category}</p>
              <p className="text-green-400 font-bold text-xl mb-4">₹{p.price}</p>

              {/* Quantity Input */}
              <div className="flex items-center mb-4">
                <label className="mr-2 text-gray-200 font-medium">Qty:</label>
                <input
                  type="number"
                  min="1"
                  value={qty[p._id] || 1}
                  onChange={(e) => handleQty(p._id, e.target.value)}
                  className="w-16 p-2 border border-gray-600 rounded-lg text-center bg-gray-900 text-gray-100 focus:outline-none focus:ring-1 focus:ring-green-400"
                />
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 mt-auto">
                <button
                  onClick={() =>
                    API.post("/user/cart", { productId: p._id, quantity: qty[p._id] || 1 })
                      .then(() => alert("Added to cart"))
                      .catch(err => console.log(err))
                  }
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-semibold transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() =>
                    API.post("/user/wishlist", { productId: p._id })
                      .then(() => alert("Added to wishlist"))
                      .catch(err => console.log(err))
                  }
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-xl font-semibold transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  Wishlist
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
