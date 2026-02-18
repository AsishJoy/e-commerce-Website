import { useEffect, useState } from "react";
import API from "../../services/api";

export default function ManageUsers() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/admin/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(search.toLowerCase()) ||
    user.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900 p-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-white">
          Manage Users
        </h2>

        <span className="bg-indigo-600/20 text-indigo-400 px-4 py-1 rounded-full text-sm font-semibold border border-indigo-500/30">
          Total: {users.length}
        </span>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full md:w-1/3 mb-8 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
      />

      {/* Loading */}
      {loading ? (
        <p className="text-gray-400">Loading users...</p>
      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredUsers.map(u => (
            <div
              key={u._id}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl hover:scale-105 transition duration-300"
            >
              <h3 className="text-lg font-semibold text-white mb-3">
                {u.name}
              </h3>

              <p className="text-sm text-gray-300 mb-1">
                <span className="font-medium text-gray-400">Email:</span> {u.email}
              </p>

              {u.phone && (
                <p className="text-sm text-gray-300 mb-1">
                  <span className="font-medium text-gray-400">Phone:</span> {u.phone}
                </p>
              )}

              {u.role && (
                <span
                  className={`inline-block mt-3 px-3 py-1 text-xs font-semibold rounded-full border
                  ${u.role === "admin"
                    ? "bg-red-600/20 text-red-400 border-red-500/30"
                    : "bg-green-600/20 text-green-400 border-green-500/30"
                  }`}
                >
                  {u.role}
                </span>
              )}

              {u.createdAt && (
                <p className="text-xs text-gray-500 mt-4">
                  Joined: {new Date(u.createdAt).toLocaleDateString()}
                </p>
              )}
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
