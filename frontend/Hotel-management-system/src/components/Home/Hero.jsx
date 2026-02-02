import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Hero.css';

function Hero() {
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);

  const handleAvailabilityCheck = (e) => {
    e.preventDefault();
    if (!checkInDate || !checkOutDate) {
      alert('Please select both check-in and check-out dates');
      return;
    }
    if (checkOutDate <= checkInDate) {
      alert('Check-out date must be after check-in date');
      return;
    }
    const roomsSection = document.getElementById('rooms');
    if (roomsSection) {
      roomsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCheckInChange = (date) => {
    setCheckInDate(date);
    if (checkOutDate && date && checkOutDate <= date) {
      setCheckOutDate(null);
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-heading">Welcome to Ella Mount Heaven</h1>
        <p className="hero-subtitle">Experience luxury in the heart of nature</p>
      </div>

      <form className="availability-bar" onSubmit={handleAvailabilityCheck}>
        <div className="availability-field">
          <label htmlFor="check-in">Check-In</label>
          <DatePicker
            id="check-in"
            selected={checkInDate}
            onChange={handleCheckInChange}
            minDate={new Date()}
            startDate={checkInDate}
            endDate={checkOutDate}
            selectsStart
            dateFormat="MM/dd/yyyy"
            placeholderText="mm/dd/yyyy"
            className="availability-date-input"
          />
        </div>
        <div className="availability-field">
          <label htmlFor="check-out">Check-Out</label>
          <DatePicker
            id="check-out"
            selected={checkOutDate}
            onChange={(date) => setCheckOutDate(date)}
            minDate={checkInDate || new Date()}
            startDate={checkInDate}
            endDate={checkOutDate}
            selectsEnd
            dateFormat="MM/dd/yyyy"
            placeholderText="mm/dd/yyyy"
            className="availability-date-input"
            disabled={!checkInDate}
          />
        </div>
        <div className="availability-field">
          <label htmlFor="guests">Guests</label>
          <select id="guests" defaultValue="1">
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4+ Guests</option>
          </select>
        </div>
        <button type="submit" className="availability-action">
          Check Availability
        </button>
      </form>
    </section>
  );
}

export default Hero;
