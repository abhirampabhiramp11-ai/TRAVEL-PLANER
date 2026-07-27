import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function ImageSlider({ images, mainImage, title }) {
  const [current, setCurrent] = useState(0);
  const allImages = [mainImage, ...(images || [])].filter(Boolean);

  if (allImages.length === 0) {
    return (
      <div
        className="h-48 rounded-xl mb-4 bg-gray-200"
      ></div>
    );
  }

  return (
    <div className="relative h-48 rounded-xl mb-4 overflow-hidden">
      <img
        src={allImages[current]}
        alt={title}
        className="w-full h-full object-cover"
      />
      {allImages.length > 1 && (
        <>
          <button
            onClick={() =>
              setCurrent((current - 1 + allImages.length) % allImages.length)
            }
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-70"
          >
            &lt;
          </button>
          <button
            onClick={() => setCurrent((current + 1) % allImages.length)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-70"
          >
            &gt;
          </button>
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
            {allImages.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrent(i)}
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

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const pkg = location.state?.pkg;
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [travelDate, setTravelDate] = useState("");
  const [loading, setLoading] = useState(false);

  const adultAmount = pkg ? pkg.price * adults : 0;
  const childAmount = pkg ? pkg.price * 0.5 * children : 0;
  const totalAmount = adultAmount + childAmount;
  const totalTravelers = adults + children;

  const handlePayment = async () => {
    if (!travelDate) {
      alert("Please select a travel date!");
      return;
    }
    setLoading(true);
    try {
      const orderRes = await axios.post("http://localhost:4000/create-order", {
        amount: totalAmount,
      });
      const order = orderRes.data;
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Travel Planner",
        description: pkg.title,
        order_id: order.id,
        handler: async function (response) {
          const userId = localStorage.getItem("userId");
          await axios.post("http://localhost:4000/book-trip", {
            userId,
            packageId: pkg._id,
            travelers: totalTravelers,
            adults,
            children,
            totalAmount,
            travelDate,
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
          });
          alert("Payment Successful! Booking Confirmed!");
          navigate("/booking-history");
        },
        prefill: {
          name: "Traveler",
          email: "traveler@example.com",
        },
        theme: {
          color: "#f97316",
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert("Payment Failed!");
      console.log(err);
    }
    setLoading(false);
  };

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">No package selected!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-8">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Complete Your Booking
        </h2>

        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <ImageSlider
            images={pkg.images}
            mainImage={pkg.image}
            title={pkg.title}
          />
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {pkg.title}
          </h3>
          <p className="text-orange-500 font-semibold mb-1">
            {pkg.destination}
          </p>
          <p className="text-gray-500 text-sm mb-3">{pkg.description}</p>
          <div className="flex justify-between">
            <span className="text-green-600 font-bold">
              Rs.{pkg.price} / adult
            </span>
            <span className="text-blue-500 font-bold">
              Rs.{pkg.price * 0.5} / child
            </span>
            <span className="text-gray-400">{pkg.duration}</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <label className="block text-gray-700 font-semibold mb-3">
            Travel Date
          </label>
          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <h3 className="text-gray-700 font-semibold mb-4">Travelers</h3>
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="font-semibold text-gray-800">Adults</p>
              <p className="text-gray-400 text-sm">Rs.{pkg.price} / person</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setAdults(Math.max(1, adults - 1))}
                className="w-10 h-10 bg-gray-100 rounded-full font-bold text-lg hover:bg-gray-200"
              >
                -
              </button>
              <span className="text-xl font-bold text-gray-800 w-6 text-center">
                {adults}
              </span>
              <button
                onClick={() => setAdults(adults + 1)}
                className="w-10 h-10 bg-orange-500 text-white rounded-full font-bold text-lg hover:bg-orange-600"
              >
                +
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-800">Children</p>
              <p className="text-gray-400 text-sm">
                Under 15 - Rs.{pkg.price * 0.5} / child (50% off)
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setChildren(Math.max(0, children - 1))}
                className="w-10 h-10 bg-gray-100 rounded-full font-bold text-lg hover:bg-gray-200"
              >
                -
              </button>
              <span className="text-xl font-bold text-gray-800 w-6 text-center">
                {children}
              </span>
              <button
                onClick={() => setChildren(children + 1)}
                className="w-10 h-10 bg-blue-500 text-white rounded-full font-bold text-lg hover:bg-blue-600"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <h3 className="text-gray-700 font-semibold mb-4">Price Breakdown</h3>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <p className="text-gray-500">
                Adults ({adults} x Rs.{pkg.price})
              </p>
              <p className="text-gray-800 font-semibold">Rs.{adultAmount}</p>
            </div>
            {children > 0 && (
              <div className="flex justify-between">
                <p className="text-gray-500">
                  Children ({children} x Rs.{pkg.price * 0.5})
                </p>
                <p className="text-gray-800 font-semibold">Rs.{childAmount}</p>
              </div>
            )}
            <div className="border-t pt-2 flex justify-between">
              <p className="text-gray-700 font-bold">Total Amount</p>
              <p className="text-green-600 font-bold text-2xl">
                Rs.{totalAmount}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-orange-500 text-white py-4 rounded-2xl hover:bg-orange-600 font-bold text-lg transition shadow-lg"
        >
          {loading ? "Processing..." : `Pay Rs.${totalAmount}`}
        </button>

        <p className="text-center text-gray-400 text-sm mt-4">
          Secured by Razorpay
        </p>
      </div>
    </div>
  );
}

export default Booking;