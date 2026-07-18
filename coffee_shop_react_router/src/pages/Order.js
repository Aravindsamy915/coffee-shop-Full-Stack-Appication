import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import "./Order.css";

export default function Order() {
  const location = useLocation();
  const navigate = useNavigate();
  const { token, isLoggedIn } = useAuth();
  const item = location.state?.item;

  const [quantity, setQuantity] = useState(1);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(null);

  if (!item) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>No item selected</h2>;
  }

  if (!isLoggedIn) {
    return (
      <div className="order-container">
        <h2>Please log in to place an order</h2>
        <Link to="/">Go to login</Link>
      </div>
    );
  }

  async function handleConfirm() {
    setError("");
    setPlacing(true);
    try {
      const order = await api.placeOrder(
        [{ coffeeId: item._id, quantity }],
        token
      );
      setConfirmed(order);
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  }

  if (confirmed) {
    return (
      <div className="order-container">
        <h1>Order confirmed!</h1>
        <p>
          {quantity} × {item.name} — total ₹{confirmed.total}
        </p>
        <button className="confirm-btn" onClick={() => navigate("/menu")}>
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="order-container">
      <h1>Ordering: {item.name} — ₹{item.price}</h1>

      <img
        src={item.image || `/images/${item.id || 1}.jpg`}
        alt={item.name}
        className="order-image"
      />

      <div style={{ margin: "16px 0" }}>
        <label>
          Quantity:{" "}
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            style={{ width: "60px" }}
          />
        </label>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <button onClick={handleConfirm} className="confirm-btn" disabled={placing}>
        {placing ? "Placing order…" : "Confirm Order"}
      </button>
    </div>
  );
}
