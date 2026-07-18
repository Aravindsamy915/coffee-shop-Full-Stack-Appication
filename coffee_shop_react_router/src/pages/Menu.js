import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import './Menu.css';

export default function Menu() {
  const navigate = useNavigate();
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getMenu()
      .then(setCoffees)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleOrderNow(coffee) {
    navigate('/order', { state: { item: coffee } });
  }

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading menu…</h2>;
  if (error) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Couldn't load menu: {error}</h2>;

  return (
    <div className="menu-container">
      <h1> Aravind Coffee Cafe Menu </h1>
      <div className="coffee-grid">
        {coffees.map((c) => (
          <div key={c._id} className="coffee-card">
            <img src={c.image || '/images/coffee-bg.jpg'} alt={c.name} />
            <h3>{c.name} — ₹{c.price}</h3>
            <p>{c.desc}</p>
            <p>
              <Link to={`/menu/${c._id}`}>View details</Link>
              <button onClick={() => handleOrderNow(c)}>Order Now</button>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
