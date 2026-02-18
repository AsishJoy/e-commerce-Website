import { useState, useEffect } from "react";
import API from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";

function OtpPage() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  // Redirect if no email
  useEffect(() => {
    if (!email) {
      navigate("/email");
    }
  }, [email, navigate]);

  const verifyOtp = async () => {
    if (!otp) {
      setError("Please enter OTP");
      return;
    }

    try {
      setError("");
      setLoading(true);

      await API.post("/verify-otp", {
        email,
        otp,
      });

      setSuccess(true);

      // Smooth redirect
      setTimeout(() => {
        navigate("/signup-details", { state: { email } });
      }, 1500);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900 px-4">

      <div className="w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">

        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Verify OTP
        </h2>

        <p className="text-gray-300 text-center mb-6 text-sm">
          OTP sent to <span className="text-indigo-400 font-medium">{email}</span>
        </p>

        {/* Success Message */}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-500/20 border border-green-400 text-green-300 text-sm text-center">
            ✅ OTP Verified Successfully
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-400 text-red-300 text-sm text-center">
            {error}
          </div>
        )}

        {/* OTP Input */}
        <input
          type="text"
          placeholder="Enter 6-digit OTP"
          maxLength={6}
          className="w-full px-4 py-3 rounded-lg 
                     bg-white/5 text-white 
                     border border-white/20 
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 
                     placeholder-gray-400 tracking-widest text-center text-lg"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        {/* Verify Button */}
        <button
          onClick={verifyOtp}
          disabled={loading}
          className="mt-6 w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-300 flex justify-center items-center"
        >
          {loading ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
          ) : (
            "Verify OTP"
          )}
        </button>

        {/* Back */}
        <p
          onClick={() => navigate("/email")}
          className="text-center mt-6 text-gray-400 text-sm cursor-pointer hover:text-white transition"
        >
          Back to Email
        </p>

      </div>
    </div>
  );
}

export default OtpPage;
