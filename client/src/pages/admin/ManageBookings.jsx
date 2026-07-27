import { useState, useEffect } from "react";
import axios from "axios";

function ManageBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:4000/booking-history");
      setBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`http://localhost:4000/booking/${id}`);
        alert("Booking Deleted!");
        fetchBookings();
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Manage Bookings
      </h2>

      {bookings.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No bookings found!
        </p>
      ) : (
        <div className="max-w-5xl mx-auto space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <div className="flex justify-between items-start">
                <div className="grid grid-cols-2 gap-4 flex-1">
                  <div>
                    <p className="text-gray-400 text-xs uppercase font-semibold mb-1">
                      User
                    </p>
                    <p className="text-gray-800 font-semibold">
                      {booking.userName}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {booking.userEmail}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase font-semibold mb-1">
                      Package
                    </p>
                    <p className="text-gray-800 font-semibold">
                      {booking.packageName}
                    </p>
                    <p className="text-orange-500 text-sm">
                      {booking.destination}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase font-semibold mb-1">
                      Travelers
                    </p>
                    <p className="text-gray-800 font-semibold">
                      {booking.travelers}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs uppercase font-semibold mb-1">
                      Date
                    </p>
                    <p className="text-gray-800 font-semibold">
                      {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right ml-6">
                  <p className="text-green-600 font-bold text-2xl mb-2">
                    Rs.{booking.totalAmount}
                  </p>
                  <span className="bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full font-semibold block mb-3">
                    Confirmed
                  </span>
                  <button
                    onClick={() => handleDelete(booking._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-semibold w-full"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageBookings;