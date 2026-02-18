import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    API.get("/admin/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  };

  const deleteProduct = async (id) => {
    await API.delete(`/admin/product/${id}`);
    fetchProducts();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900 p-8">

      <h2 className="text-3xl font-bold text-white mb-8">
        All Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {products.map(p => (
          <div
            key={p._id}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl hover:scale-105 transition duration-300"
          >

            <h3 className="text-lg font-bold text-white mb-2">
              {p.title}
            </h3>

            <p className="text-indigo-400 font-semibold mb-1">
              ₹ {p.price}
            </p>

            <p className="text-gray-300 text-sm mb-1">
              Category: {p.category}
            </p>

            <p className="text-gray-400 text-sm">
              Stock: {p.stock}
            </p>

            <div className="flex gap-3 mt-5">

              <button
                onClick={() => navigate(`/admin/dashboard/edit/${p._id}`)}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition shadow-md"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProduct(p._id)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl font-medium transition shadow-md"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
