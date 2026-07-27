import { useState, useEffect } from "react";
import axios from "axios";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [reviewForm, setReviewForm] = useState({});
  const [showReview, setShowReview] = useState({});

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const res = await axios.get("http://localhost:4000/booking-history");
      const userBookings = res.data.filter(
        (booking) => booking.userId === userId
      );
      setBookings(userBookings);
    } catch (err) {
      console.log(err);
    }
  };

  const handleCancel = async (booking) => {
    if (window.confirm("Cancel this booking and get refund?")) {
      try {
        if (booking.paymentId) {
          await axios.post("http://localhost:4000/refund", {
            paymentId: booking.paymentId,
            amount: booking.totalAmount,
          });
        }
        await axios.delete(`http://localhost:4000/booking/${booking._id}`);
        alert("Booking Cancelled & Refund Initiated!");
        fetchBookings();
      } catch (err) {
        console.log(err);
        alert("Cancellation Failed!");
      }
    }
  };

  const handleReviewSubmit = async (booking) => {
    const form = reviewForm[booking._id];
    if (!form || !form.rating || !form.comment) {
      alert("Please add rating and comment!");
      return;
    }
    try {
      const userName = localStorage.getItem("username") || "User";
      await axios.post("http://localhost:4000/add-review", {
        userId: booking.userId,
        userName,
        packageId: booking.packageId,
        bookingId: booking._id,
        rating: form.rating,
        comment: form.comment,
      });
      alert("Review Added!");
      setShowReview({ ...showReview, [booking._id]: false });
    } catch (err) {
      alert("Already Reviewed!");
    }
  };

  const isTravelDatePassed = (travelDate) => {
    if (!travelDate) return false;
    const today = new Date();
    const travel = new Date(travelDate);
    return travel < today;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        My Booking History
      </h2>
      {bookings.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-500 text-lg">No bookings found!</p>
          <a href="/packages" className="text-orange-500 font-semibold hover:underline">
            Explore Packages
          </a>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 text-sm mb-1">
                    Booking ID:{" "}
                    <span className="text-gray-800 font-semibold">
                      {booking._id}
                    </span>
                  </p>
                  <p className="text-gray-500 text-sm mb-1">
                    Travelers:{" "}
                    <span className="text-gray-800 font-semibold">
                      {booking.travelers}
                    </span>
                  </p>
                  <p className="text-gray-500 text-sm mb-1">
                    Booking Date:{" "}
                    <span className="text-gray-800 font-semibold">
                      {new Date(booking.bookingDate).toLocaleDateString()}
                    </span>
                  </p>
                  {booking.travelDate && (
                    <p className="text-gray-500 text-sm mb-1">
                      Travel Date:{" "}
                      <span className="text-orange-500 font-semibold">
                        {new Date(booking.travelDate).toLocaleDateString()}
                      </span>
                    </p>
                  )}
                  {booking.paymentId && (
                    <p className="text-gray-500 text-sm">
                      Payment ID:{" "}
                      <span className="text-gray-800 font-semibold">
                        {booking.paymentId}
                      </span>
                    </p>
                  )}
                </div>
                <div className="text-right space-y-2">
                  <p className="text-green-600 font-bold text-xl">
                    Rs.{booking.totalAmount}
                  </p>
                  <span className="bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full font-semibold block">
                    Confirmed
                  </span>
                  {isTravelDatePassed(booking.travelDate) ? (
                    <button
                      onClick={() =>
                        setShowReview({
                          ...showReview,
                          [booking._id]: !showReview[booking._id],
                        })
                      }
                      className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 font-semibold w-full text-sm"
                    >
                      Add Review
                    </button>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-600 text-sm px-3 py-1 rounded-full font-semibold block">
                      Upcoming Trip
                    </span>
                  )}
                  <button
                    onClick={() => handleCancel(booking)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-semibold w-full text-sm"
                  >
                    Cancel & Refund
                  </button>
                </div>
              </div>
              {showReview[booking._id] && (
                <div className="mt-4 border-t pt-4">
                  <h4 className="text-gray-700 font-semibold mb-3">
                    Add Your Review
                  </h4>
                  <div className="flex gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() =>
                          setReviewForm({
                            ...reviewForm,
                            [booking._id]: {
                              ...reviewForm[booking._id],
                              rating: star,
                            },
                          })
                        }
                        className={`text-2xl ${
                          reviewForm[booking._id]?.rating >= star
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <textarea
                    placeholder="Share your experience..."
                    value={reviewForm[booking._id]?.comment || ""}
                    onChange={(e) =>
                      setReviewForm({
                        ...reviewForm,
                        [booking._id]: {
                          ...reviewForm[booking._id],
                          comment: e.target.value,
                        },
                      })
                    }
                    className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 mb-3"
                    rows="3"
                  />
                  <button
                    onClick={() => handleReviewSubmit(booking)}
                    className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-semibold"
                  >
                    Submit Review
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingHistory;