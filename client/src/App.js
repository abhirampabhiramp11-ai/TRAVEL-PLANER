import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Packages from "./pages/Packages";
import Booking from "./pages/Booking";
import BookingHistory from "./pages/BookingHistory";
import Cart from "./pages/Cart";
import PackageDetail from "./pages/PackageDetail";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManagePackages from "./pages/admin/ManagePackages";
import ManageBookings from "./pages/admin/ManageBookings";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/package/:id" element={<PackageDetail />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking-history" element={<BookingHistory />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/packages" element={<ManagePackages />} />
        <Route path="/admin/bookings" element={<ManageBookings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;