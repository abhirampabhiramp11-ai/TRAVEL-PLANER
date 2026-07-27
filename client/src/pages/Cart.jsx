import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const res = await axios.get(`http://localhost:4000/get-cart/${userId}`);
      setCartItems(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/remove-from-cart/${id}`);
      alert("Removed from cart!");
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const handleBook = (item) => {
    navigate("/booking", {
      state: {
        pkg: {
          _id: item.packageId,
          title: item.title,
          destination: item.destination,
          price: item.price,
          duration: item.duration,
          image: item.image,
        },
      },
    });
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        My Cart
      </h2>

      {cartItems.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Your cart is empty!</p>
          <button
            onClick={() => navigate("/packages")}
            className="bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600"
          >
            Explore Packages
          </button>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4 mb-6">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="bg-white p-5 rounded-xl shadow-md flex justify-between items-center"
              >
                <div className="flex gap-4 items-center">
                  <img
                    src={item.image || "https://via.placeholder.com/100"}
                    alt={item.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-orange-500 font-semibold">
                      {item.destination}
                    </p>
                    <p className="text-gray-400 text-sm">{item.duration}</p>
                    <p className="text-green-600 font-bold">Rs.{item.price}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleBook(item)}
                    className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 font-semibold"
                  >
                    Book Now
                  </button>
                  <button
                    onClick={() => handleRemove(item._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="bg-white p-6 rounded-xl shadow-md flex justify-between items-center">
            <div>
              <p className="text-gray-500">Total Items: {cartItems.length}</p>
              <p className="text-2xl font-bold text-gray-800">
                Total: Rs.{totalAmount}
              </p>
            </div>
            <button
              onClick={() => navigate("/packages")}
              className="bg-gray-100 text-gray-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200"
            >
              Add More
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;