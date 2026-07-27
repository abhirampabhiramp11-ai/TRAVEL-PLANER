import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/register", form);
      alert("Registration Successful!");
      navigate("/login");
    } catch (err) {
      alert("Registration Failed!");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div
        className="hidden md:flex w-1/2 relative"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 p-12 flex flex-col justify-end">
          <h2 className="text-white text-4xl font-bold mb-3">
            Start Your Journey
          </h2>
          <p className="text-gray-200 text-lg">
            Join thousands of happy travelers
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-8 bg-white">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Create Account
          </h1>
          <p className="text-gray-500 mb-8">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-orange-500 font-semibold cursor-pointer hover:underline"
            >
              Sign In
            </span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Username
              </label>
              <input
                type="text"
                name="username"
                placeholder="Your name"
                onChange={handleChange}
                className="w-full border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-gray-50"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                onChange={handleChange}
                className="w-full border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-gray-50"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                onChange={handleChange}
                className="w-full border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 bg-gray-50"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-4 rounded-xl hover:bg-orange-600 font-bold text-lg transition"
            >
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;