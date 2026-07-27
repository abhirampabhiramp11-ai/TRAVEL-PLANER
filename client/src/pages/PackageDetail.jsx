import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetchPackage();
    fetchReviews();
  }, []);

  const fetchPackage = async () => {
    try {
      const res = await axios.get("http://localhost:4000/all-packages");
      const found = res.data.find((p) => p._id === id);
      setPkg(found);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/get-reviews/${id}`);
      setReviews(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleBook = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please Login First!");
      navigate("/login");
      return;
    }
    navigate("/booking", { state: { pkg } });
  };

  const handleAddToCart = async () => {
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

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  const allImages = [pkg.image, ...(pkg.images || [])].filter(Boolean);

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Image Slider */}
      <div className="relative h-96">
        <img
          src={allImages[current] || "https://via.placeholder.com/800x400"}
          alt={pkg.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-30"></div>
        {allImages.length > 1 && (
          <>
            <button
              onClick={() =>
                setCurrent((current - 1 + allImages.length) % allImages.length)
              }
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-70"
            >
              &lt;
            </button>
            <button
              onClick={() => setCurrent((current + 1) % allImages.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-opacity-70"
            >
              &gt;
            </button>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {allImages.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-3 h-3 rounded-full cursor-pointer ${
                    i === current ? "bg-white" : "bg-white bg-opacity-50"
                  }`}
                ></div>
              ))}
            </div>
          </>
        )}
        <div className="absolute bottom-8 left-8 text-white">
          <h1 className="text-4xl font-bold mb-2">{pkg.title}</h1>
          <p className="text-orange-400 text-xl font-semibold">
            {pkg.destination}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto py-10 px-8">
        {/* Package Info */}
        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-green-600 font-bold text-3xl">
                Rs.{pkg.price}
                <span className="text-gray-400 text-lg font-normal"> / adult</span>
              </p>
              <p className="text-blue-500 font-semibold">
                Rs.{pkg.price * 0.5} / child (50% off)
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-500">{pkg.duration}</p>
              {averageRating && (
                <p className="text-yellow-500 font-bold text-lg">
                  ★ {averageRating} ({reviews.length} reviews)
                </p>
              )}
            </div>
          </div>
          <p className="text-gray-600 mb-6">{pkg.description}</p>
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gray-800 text-white py-3 rounded-xl hover:bg-gray-900 font-bold"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBook}
              className="flex-1 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600 font-bold"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Reviews & Ratings
          </h3>
          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="border-b pb-4 last:border-0"
                >
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-semibold text-gray-800">
                      {review.userName}
                    </p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-lg ${
                            review.rating >= star
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{review.comment}</p>
                  <p className="text-gray-400 text-xs mt-1">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PackageDetail;