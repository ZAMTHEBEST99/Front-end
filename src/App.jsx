// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyReservations from "./pages/MyReservations";
import EventCreate from "./pages/EventCreate";
import ProtectedRoute from "./components/ProtectedRoute";
import NosOffres from "./pages/NosOffres";
import ServicesComSN from "./pages/ServicesComSN";

import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";

import CartProvider from "./context/CartProvider";
import CartSheet from "./components/CartSheet";

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route
          path="/events/new"
          element={
            <ProtectedRoute role="ORGANIZER">
              <EventCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reservations"
          element={
            <ProtectedRoute>
              <MyReservations />
            </ProtectedRoute>
          }
        />

        <Route path="/nos-offres" element={<NosOffres />} />
        <Route path="/presentation" element={<ServicesComSN />} />

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/merci" element={<ThankYou />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      {/* Panneau panier global */}
      <CartSheet />
    </CartProvider>
  );
}
