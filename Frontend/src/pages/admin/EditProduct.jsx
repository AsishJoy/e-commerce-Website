import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../services/api";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
    stock: ""
  });

  // ================= FETCH PRODUCT =================
  useEffect(() => {
    if (!id) return;

    API.get(`/admin/product/${id}`)
      .then(res => {
        setProduct(res.data);
      })
      .catch(err => {
        console.log(err);
        alert("Product not found");
      });
  }, [id]);

  // ================= UPDATE =================
  const updateProduct = async () => {
    try {
      await API.put(`/admin/product/${id}`, product);
      alert("Updated Successfully");
      navigate("/admin/dashboard/products");
    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900 p-6">

      <div className="w-full max-w-lg bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Edit Product
        </h2>

        {/* Title */}
        <input
          className="w-full mb-4 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Title"
          value={product.title}
          onChange={e => setProduct({ ...product, title: e.target.value })}
        />

        {/* Price */}
        <input
          type="number"
          className="w-full mb-4 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Price"
          value={product.price}
          onChange={e => setProduct({ ...product, price: e.target.value })}
        />

        {/* Category */}
        <input
          className="w-full mb-4 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Category"
          value={product.category}
          onChange={e => setProduct({ ...product, category: e.target.value })}
        />

        {/* Stock */}
        <input
          type="number"
          className="w-full mb-6 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Stock"
          value={product.stock}
          onChange={e => setProduct({ ...product, stock: e.target.value })}
        />

        {/* Buttons */}
        <div className="flex gap-4">

          <button
            onClick={updateProduct}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition shadow-lg"
          >
            Update Product
          </button>

          <button
            onClick={() => navigate(-1)}
            className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Cancel
          </button>

        </div>

      </div>
    </div>
  );
}
