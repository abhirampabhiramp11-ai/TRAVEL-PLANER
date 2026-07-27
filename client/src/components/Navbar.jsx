import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setRole(localStorage.getItem("role"));
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
    navigate("/login");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-8 py-4 flex justify-between items-center transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <h1
        className={`text-xl font-bold cursor-pointer ${
          scrolled ? "text-gray-800" : "text-white"
        }`}
        onClick={() => navigate("/")}
      >
        Travel Planner
      </h1>
      <div className="flex gap-6 items-center">
        {!token ? (
          <>
            <button
              onClick={() => navigate("/packages")}
              className={`${scrolled ? "text-gray-600" : "text-white"} hover:opacity-70`}
            >
              Packages
            </button>
            <button
              onClick={() => navigate("/login")}
              className={`${scrolled ? "text-gray-600" : "text-white"} hover:opacity-70`}
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/register")}
              className="bg-orange-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-600"
            >
              Get Started
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/packages")}
              className={`${scrolled ? "text-gray-600" : "text-white"} hover:opacity-70`}
            >
              Packages
            </button>
            <button
              onClick={() => navigate("/cart")}
              className={`${scrolled ? "text-gray-600" : "text-white"} hover:opacity-70`}
            >
              Cart
            </button>
            <button
              onClick={() => navigate("/booking-history")}
              className={`${scrolled ? "text-gray-600" : "text-white"} hover:opacity-70`}
            >
              My Bookings
            </button>
            {role === "admin" && (
              <button
                onClick={() => navigate("/admin")}
                className={`${scrolled ? "text-gray-600" : "text-white"} hover:opacity-70`}
              >
                Admin
              </button>
            )}
            <button
              onClick={handleLogout}
              className="bg-orange-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-orange-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;