import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import Weather from "../components/Weather";

function ImageSlider({ images, mainImage, title }) {
  const [current, setCurrent] = useState(0);
  const allImages = [mainImage, ...(images || [])].filter(Boolean);

  if (allImages.length === 0) {
    return (
      <img
        src="https://via.placeholder.com/400x200"
        alt={title}
        className="w-full h-48 object-cover"
      />
    );
  }

  return (
    <div className="relative w-full h-48">
      <img
        src={allImages[current]}
        alt={title}
        className="w-full h-48 object-cover"
      />
      {allImages.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrent((current - 1 + allImages.length) % allImages.length);
            }}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-70"
          >
            &lt;
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCurrent((current + 1) % allImages.length);
            }}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-70"
          >
            &gt;
          </button>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
            {allImages.map((_, i) => (
              <div
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrent(i);
                }}
                className={`w-2 h-2 rounded-full cursor-pointer ${
                  i === current ? "bg-white" : "bg-white bg-opacity-50"
                }`}
              ></div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Packages() {
  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get("search");
    if (searchParam) {
      setSearch(searchParam);
    }
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await axios.get("http://localhost:4000/all-packages");
      setPackages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleBook = (e, pkg) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please Login First!");
      navigate("/login");
      return;
    }
    navigate("/booking", { state: { pkg } });
  };

  const handleAddToCart = async (e, pkg) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please Login First!");
      navigate("/login");
      return;
    }
    try {
      const userId = localStorage.getItem("userId");
      await axios.post("http://localhost:4000/add-to-cart", {
        userId,
        packageId: pkg._id,
        title: pkg.title,
        destination: pkg.destination,
        price: pkg.price,
        duration: pkg.duration,
        image: pkg.image,
      });
      alert("Added to Cart!");
    } catch (err) {
      alert("Already in Cart!");
    }
  };

  const filteredPackages = packages.filter((item) => {
    const matchSearch =
      item.destination.toLowerCase().includes(search.toLowerCase()) ||
      item.title.toLowerCase().includes(search.toLowerCase());
    const matchBudget = budget ? item.price <= parseInt(budget) : true;
    return matchSearch && matchBudget;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Travel Packages
      </h2>
      <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-3xl mx-auto">
        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full md:w-64 border p-3 rounded-lg"
        >
          <option value="">All Budgets</option>
          <option value="10000">Under Rs.10,000</option>
          <option value="20000">Under Rs.20,000</option>
          <option value="50000">Under Rs.50,000</option>
          <option value="100000">Under Rs.1,00,000</option>
        </select>
      </div>
      {filteredPackages.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No packages found!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg._id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer flex flex-col"
              onClick={() => navigate(`/package/${pkg._id}`)}
            >
              <ImageSlider
                images={pkg.images}
                mainImage={pkg.image}
                title={pkg.title}
              />
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  {pkg.title}
                </h3>
                <p className="text-orange-500 font-semibold mb-1">
                  {pkg.destination}
                </p>
                <p className="text-gray-500 text-sm mb-3 line-clamp-3">
                  {pkg.description}
                </p>
                <div className="flex justify-between items-center mb-3 mt-auto">
                  <span className="text-green-600 font-bold text-lg">
                    Rs.{pkg.price}
                  </span>
                  <span className="text-gray-400 text-sm">
                    {pkg.duration}
                  </span>
                </div>
                <div onClick={(e) => e.stopPropagation()}>
                  <Weather destination={pkg.destination} />
                </div>
                <button
                  onClick={(e) => handleAddToCart(e, pkg)}
                  className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 font-semibold mb-2 mt-3"
                >
                  Add to Cart
                </button>
                <button
                  onClick={(e) => handleBook(e, pkg)}
                  className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 font-semibold"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Packages;