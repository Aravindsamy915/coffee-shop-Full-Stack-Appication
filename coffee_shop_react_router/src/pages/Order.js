import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Order.css";

export default function Order() {
  const location = useLocation();
  const item = location.state?.item;

  // Local state list of confirmed orders
  const [items, setItems] = useState([]);

  function handleConfirm() {
    if (item) {
      setItems((prev) => [...prev, item]);
      alert(`Your order for ${item.name} has been confirmed!`);
    }
  }

  function handleRemove(id) {
    setItems((prev) => prev.filter((order) => order.id !== id));
  }

  function handleClearAll() {
    setItems([]);
  }

  const total = items.reduce((sum, order) => sum + order.price, 0);

  return (
    <div className="order-container">
      {/* Selected Item Section */}
      {item ? (
        <>
          <h1>
            Ordering: {item.name} — ₹{item.price}
          </h1>
          <img
            src={item.image || `/images/${item.id}.jpg`}
            alt={item.name}
            className="order-image"
          />
          <button onClick={handleConfirm} className="confirm-btn">
            Confirm Order
          </button>
        </>
      ) : (
        <h2 style={{ textAlign: "center", marginTop: "30px" }}>
          No item selected
        </h2>
      )}

      {/* Your Orders */}
      <div style={{ marginTop: "40px" }}>
        <h2>Your Orders</h2>
        {items.length === 0 ? (
          <p>No confirmed orders yet.</p>
        ) : (
          <>
            <ul>
              {items.map((order, index) => (
                <li key={index} style={{ marginBottom: "10px" }}>
                  {order.name} — ₹{order.price}
                  <button
                    style={{ marginLeft: "10px" }}
                    onClick={() => handleRemove(order.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <h3>Total: ₹{total}</h3>
            <button
              style={{ marginTop: "10px", background: "red", color: "white" }}
              onClick={handleClearAll}
            >
              Clear All Orders
            </button>
          </>
        )}
      </div>
    </div>
  );
}
