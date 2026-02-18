import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmailPageAlt() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const sendOtp = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed to send OTP");
        return;
      }

      alert("OTP sent successfully");
      navigate("/otp", { state: { email } });

    } catch (error) {
      console.error(error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-indigo-900 px-4">

      <div className="w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">

        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Verify Your Email
        </h2>

        <p className="text-gray-300 text-center mb-8">
          Enter your email address to receive a secure OTP.
        </p>

        {/* Floating Input */}
        <div className="relative mb-6">
          <input
            type="email"
            id="email"
            required
            className="peer w-full px-4 pt-6 pb-2 rounded-lg 
               bg-white/5 text-white 
               border border-white/20 
               focus:outline-none focus:ring-2 focus:ring-indigo-500 
               placeholder-transparent"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label
            htmlFor="email"
            className="absolute left-4 top-2 text-sm text-gray-400 
               transition-all 
               peer-placeholder-shown:top-4 
               peer-placeholder-shown:text-base 
               peer-placeholder-shown:text-gray-500 
               peer-focus:top-2 
               peer-focus:text-sm 
               peer-focus:text-indigo-400"
          >
            Email Address
          </label>
        </div>


        <button
          onClick={sendOtp}
          disabled={loading}
          className="w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-300 flex justify-center items-center"
        >
          {loading ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
          ) : (
            "Send OTP"
          )}
        </button>

        <button
          onClick={() => navigate("/login")}
          className="mt-6 w-full text-gray-300 hover:text-white transition text-sm"
        >
          Back to Login
        </button>

      </div>
    </div>
  );
}

export default EmailPageAlt;
