import { useState, useEffect } from "react";
import API from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";

export default function SignupDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const email = state?.email;

  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    gender: "",
    username: "",
    password: ""
  });

  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Safe redirect
  useEffect(() => {
    if (!email) {
      navigate("/email");
    }
  }, [email, navigate]);

  // Validation
  const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);
  const validateNotEmpty = (value) => value.trim() !== "";

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });

    switch (field) {
      case "phone":
        setError({
          ...error,
          phone: validatePhone(value)
            ? ""
            : "Phone must be 10 digits"
        });
        break;

      case "fullname":
      case "username":
      case "password":
        setError({
          ...error,
          [field]: validateNotEmpty(value)
            ? ""
            : `${field} is required`
        });
        break;

      case "gender":
        setError({
          ...error,
          gender: value ? "" : "Select gender"
        });
        break;

      default:
        break;
    }
  };

  const isFormValid = () => {
    return (
      validateNotEmpty(form.fullname) &&
      validatePhone(form.phone) &&
      form.gender &&
      validateNotEmpty(form.username) &&
      validateNotEmpty(form.password)
    );
  };

  const signup = async () => {
    if (!isFormValid()) {
      setMessage("Please fill all fields correctly");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await API.post("/signup", { email, ...form });

      setMessage("✅ Signup successful! Redirecting...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setMessage(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900 px-4">

      <div className="w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl space-y-4">

        <h2 className="text-3xl font-bold text-center text-white">
          Complete Signup
        </h2>

        <p className="text-center text-gray-400 text-sm">
          Registering with <span className="text-indigo-400">{email}</span>
        </p>

        {message && (
          <div className="p-3 rounded-lg text-center text-sm bg-white/10 border border-white/20 text-white">
            {message}
          </div>
        )}

        {/* Full Name */}
        <div>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-lg bg-white/5 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.fullname}
            onChange={(e) => handleChange("fullname", e.target.value)}
          />
          {error.fullname && (
            <p className="text-red-400 text-sm mt-1">{error.fullname}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <input
            type="text"
            placeholder="Phone Number"
            maxLength={10}
            className="w-full px-4 py-3 rounded-lg bg-white/5 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.phone}
            onChange={(e) =>
              handleChange("phone", e.target.value.replace(/\D/g, ""))
            }
          />
          {error.phone && (
            <p className="text-red-400 text-sm mt-1">{error.phone}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <select
            className="w-full px-4 py-3 rounded-lg bg-white/5 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.gender}
            onChange={(e) => handleChange("gender", e.target.value)}
          >
            <option value="" className="bg-gray-900">
              Select Gender
            </option>
            <option value="Male" className="bg-gray-900">
              Male
            </option>
            <option value="Female" className="bg-gray-900">
              Female
            </option>
          </select>
          {error.gender && (
            <p className="text-red-400 text-sm mt-1">{error.gender}</p>
          )}
        </div>

        {/* Username */}
        <div>
          <input
            type="text"
            placeholder="Username"
            className="w-full px-4 py-3 rounded-lg bg-white/5 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.username}
            onChange={(e) => handleChange("username", e.target.value)}
          />
          {error.username && (
            <p className="text-red-400 text-sm mt-1">{error.username}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg bg-white/5 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
          {error.password && (
            <p className="text-red-400 text-sm mt-1">{error.password}</p>
          )}
        </div>

        {/* Signup Button */}
        <button
          onClick={signup}
          disabled={!isFormValid() || loading}
          className={`w-full py-3 rounded-full font-semibold transition flex justify-center items-center ${
            isFormValid()
              ? "bg-indigo-600 hover:bg-indigo-700 text-white"
              : "bg-gray-600 cursor-not-allowed text-gray-300"
          }`}
        >
          {loading ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
          ) : (
            "Create Account"
          )}
        </button>

      </div>
    </div>
  );
}
