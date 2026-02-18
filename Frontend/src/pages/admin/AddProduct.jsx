import { useState } from "react";
import API from "../../services/api";

export default function AddProduct() {

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    stock: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/product", form);
      alert("Product Added Successfully ✅");

      setForm({
        title: "",
        price: "",
        category: "",
        stock: ""
      });
    } catch (error) {
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900 p-6">

      {/* Glass Card */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl space-y-6"
      >

        <h2 className="text-3xl font-bold text-white text-center mb-4">
          Add New Product
        </h2>

        {/* Title */}
        <input
          type="text"
          placeholder="Product Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          className="w-full bg-white/5 border border-white/20 text-white placeholder-gray-400 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          required
        />

        {/* Price */}
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })}
          className="w-full bg-white/5 border border-white/20 text-white placeholder-gray-400 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          required
        />

        {/* Category */}
        <input
          type="text"
          placeholder="Category"
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          className="w-full bg-white/5 border border-white/20 text-white placeholder-gray-400 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          required
        />

        {/* Stock */}
        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={e => setForm({ ...form, stock: e.target.value })}
          className="w-full bg-white/5 border border-white/20 text-white placeholder-gray-400 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          required
        />

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition duration-300 shadow-lg"
        >
          Add Product
        </button>

      </form>

    </div>
  );
}
