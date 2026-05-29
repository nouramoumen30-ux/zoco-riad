import { useState } from 'react';
import { BookingDetails } from '../types';

interface HeroProps {
  onCheckAvailability: (details: BookingDetails) => void;
}

export default function Hero({ onCheckAvailability }: HeroProps) {
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckAvailability({ checkin, checkout, guests });
  };

  return (
    <section className="hero">
      <h1>ZOCO RIAD</h1>
      <p>A Highly Curated Hideaway Stay within the Medina</p>

      <form className="booking-bar" id="booking-engine-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="checkin">Check-In</label>
          <input 
            type="date" 
            id="checkin" 
            required 
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="checkout">Check-Out</label>
          <input 
            type="date" 
            id="checkout" 
            required 
            value={checkout}
            onChange={(e) => setCheckout(e.target.value)}
          />
        </div>
        <div className="input-group">
          <label htmlFor="guests">Guests</label>
          <select 
            id="guests" 
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
          </select>
        </div>
        <button 
          type="submit" 
          className="cta-btn" 
          style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-white)', border: 'none' }}
        >
          Check Availability
        </button>
      </form>
    </section>
  );
}
