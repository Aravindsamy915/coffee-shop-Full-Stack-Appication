import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import './CoffeeDetail.css';

export default function CoffeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coffee, setCoffee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getCoffee(id)
      .then(setCoffee)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  function handleOrder() {
    navigate('/order', { state: { item: coffee } });
  }

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading…</h2>;
  if (error || !coffee)
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Coffee not found</h2>;

  return (
    <div className="coffee-detail-container">
      <h1>{coffee.name}</h1>
      <p>{coffee.desc}</p>
      <p>Price: ₹{coffee.price}</p>

      <img
        src={coffee.image || '/images/coffee-bg.jpg'}
        alt={coffee.name}
        className="coffee-detail-image"
      />

      <button onClick={handleOrder} className="order-btn">
        Order this
      </button>

      <button onClick={() => navigate(-1)} className="back-btn">
        Go Back
      </button>
    </div>
  );
}
