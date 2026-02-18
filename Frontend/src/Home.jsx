import { useNavigate } from "react-router-dom";

export default function HomeAlt() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-900 text-white">

      {/* Top Navigation */}
      <header className="flex justify-between items-center px-8 py-6 backdrop-blur-md bg-white/10 border-b border-white/10">
        <h1 className="text-3xl font-extrabold tracking-wide">
          ShopVerse
        </h1>

        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 rounded-full border border-white hover:bg-white hover:text-black transition"
          >
            Sign In
          </button>

          <button
            onClick={() => navigate("/email")}
            className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 transition"
          >
            Join Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-24">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Elevate Your <span className="text-indigo-400">Shopping</span> Experience
        </h2>

        <p className="mt-6 max-w-2xl text-gray-300 text-lg">
          Discover premium products with lightning-fast delivery and seamless checkout.
          Experience the future of online shopping today.
        </p>

        <div className="mt-8 flex gap-6">
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-3 bg-indigo-600 rounded-full text-lg hover:bg-indigo-700 transition shadow-lg"
          >
            Explore Now
          </button>

          <button
            onClick={() => navigate("/email")}
            className="px-8 py-3 border border-gray-400 rounded-full text-lg hover:bg-white hover:text-black transition"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Feature Cards - Glass Style */}
      <section className="px-8 pb-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          <div className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">⚡ Instant Checkout</h3>
            <p className="text-gray-300">
              Smooth and quick purchasing process with zero hassle.
            </p>
          </div>

          <div className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">🚀 Super Fast Shipping</h3>
            <p className="text-gray-300">
              Orders delivered in record time with live tracking updates.
            </p>
          </div>

          <div className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:scale-105 transition">
            <h3 className="text-2xl font-semibold mb-4">🔒 Secure Payments</h3>
            <p className="text-gray-300">
              Your transactions are encrypted and 100% protected.
            </p>
          </div>

        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-indigo-600 text-center py-16 px-6">
        <h3 className="text-4xl font-bold">
          Ready to Start Shopping?
        </h3>

        <p className="mt-4 text-lg text-indigo-100">
          Join thousands of happy customers today.
        </p>

        <button
          onClick={() => navigate("/email")}
          className="mt-6 px-10 py-3 bg-white text-indigo-700 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Create Free Account
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center py-6">
        <p>© 2026 ShopVerse. Designed for the future.</p>
      </footer>

    </div>
  );
}
