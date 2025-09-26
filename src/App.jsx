import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Offers from "./pages/Offers";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Loyalty from "./pages/Loyalty/Loyalty";
import GuestLayout from "./layouts/GuestLayout";
import MyBookings from "./pages/MyBookings/MyBookings";
import Reviews from "./pages/Reviews/Reviews";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoutes";
import Profile from "./pages/Profile/Profile";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-16">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route element={<PublicRoute />}>
            <Route path="/auth" element={<Auth />} />
            {/* <Route path="/register" element={<Register />} /> */}
          </Route>

          {/* User dashboard (role: user) */}
          <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
            <Route path="/guest" element={<GuestLayout />}>
              <Route path="profile" element={<Profile />} />
              <Route path="bookings" element={<MyBookings />} />
              <Route path="loyalty" element={<Loyalty />} />
              <Route path="reviews" element={<Reviews />} />
              {/* Removed SavedAddress route */}
              <Route index element={<Navigate to="bookings" replace />} />
            </Route>
          </Route>

          {/* Example: Admin dashboard */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<h2>Admin Dashboard</h2>} />
          </Route>

          {/* Example: Hotel Manager dashboard */}
          <Route element={<ProtectedRoute allowedRoles={["hotelmanager"]} />}>
            <Route path="/hotelmanager" element={<h2>Hotel Manager Dashboard</h2>} />
          </Route>
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}
