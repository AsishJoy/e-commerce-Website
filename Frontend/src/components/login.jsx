import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token && role === "admin") navigate("/admin/dashboard");
    if (token && role === "user") navigate("/user");
  }, []);

  const login = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      alert("Login successful");

      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user");
      }

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900 px-4">

      <div className="w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">

        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Welcome Back
        </h2>

        <p className="text-gray-300 text-center mb-8">
          Login to continue to your dashboard.
        </p>

       {/* Email Input */}
<div className="mb-5">
  <input
    type="email"
    placeholder="Email Address"
    className="w-full px-4 py-3 rounded-lg bg-white/10 text-white 
               border border-white/20 
               focus:outline-none focus:ring-2 focus:ring-indigo-500 
               placeholder-gray-400"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

{/* Password Input */}
<div className="mb-6">
  <input
    type="password"
    placeholder="Password"
    className="w-full px-4 py-3 rounded-lg bg-white/10 text-white 
               border border-white/20 
               focus:outline-none focus:ring-2 focus:ring-indigo-500 
               placeholder-gray-400"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
</div>


        {/* Login Button */}
        <button
          onClick={login}
          disabled={loading}
          className="w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-300 flex justify-center items-center"
        >
          {loading ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
          ) : (
            "Login"
          )}
        </button>

        {/* Signup */}
        <p className="text-center mt-6 text-gray-300 text-sm">
          Don’t have an account?{" "}
          <span
            className="text-indigo-400 font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/email")}
          >
            Create Account
          </span>
        </p>

      </div>
    </div>
  );
}
