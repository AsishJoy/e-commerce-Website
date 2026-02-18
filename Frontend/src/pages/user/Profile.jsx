import { useEffect, useState } from "react";
import API from "../../services/api";
import { FaUserCircle } from "react-icons/fa";

export default function Profile() {
  const [user, setUser] = useState({});
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    API.get("/user/profile")
      .then((res) => setUser(res.data))
      .catch((err) => console.log(err));
  }, []);

  const update = async () => {
    try {
      await API.put("/user/profile", user);
      alert("Profile Updated");
      setEditMode(false);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen p-6 flex justify-center items-start">
      <div className="max-w-3xl w-full bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6">
        
        {/* LEFT: Avatar */}
        <div className="flex flex-col items-center gap-4 md:w-1/3">
          <FaUserCircle className="text-gray-400 text-32 md:text-48" />
          <h2 className="text-xl font-bold text-gray-100">{user.fullName || "User Name"}</h2>
          {!editMode && (
            <p className="text-gray-400">{user.email}</p>
          )}
        </div>

        {/* RIGHT: Info Fields */}
        <div className="flex-1">
          {!editMode ? (
            <div className="space-y-3 text-gray-100">
              <p><span className="font-semibold text-gray-400">Username:</span> {user.username}</p>
              <p><span className="font-semibold text-gray-400">Phone:</span> {user.phone}</p>
              <p><span className="font-semibold text-gray-400">Gender:</span> {user.gender}</p>

              <button
                onClick={() => setEditMode(true)}
                className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
              >
                Edit Profile
              </button>
            </div>
          ) : (
            <div className="space-y-3 text-gray-100">
              <input
                type="text"
                placeholder="Full Name"
                value={user.fullName || ""}
                onChange={(e) => setUser({ ...user, fullName: e.target.value })}
                className="w-full border border-gray-600 bg-gray-900 p-3 rounded-lg text-gray-100 focus:outline-none focus:ring-1 focus:ring-green-400"
              />
              <input
                type="text"
                placeholder="Username"
                value={user.username || ""}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                className="w-full border border-gray-600 bg-gray-900 p-3 rounded-lg text-gray-100 focus:outline-none focus:ring-1 focus:ring-green-400"
              />
              <input
                type="text"
                placeholder="Phone"
                value={user.phone || ""}
                onChange={(e) => setUser({ ...user, phone: e.target.value })}
                className="w-full border border-gray-600 bg-gray-900 p-3 rounded-lg text-gray-100 focus:outline-none focus:ring-1 focus:ring-green-400"
              />
              <select
                value={user.gender || ""}
                onChange={(e) => setUser({ ...user, gender: e.target.value })}
                className="w-full border border-gray-600 bg-gray-900 p-3 rounded-lg text-gray-100 focus:outline-none focus:ring-1 focus:ring-green-400"
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={update}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Update
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
