import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import apiClient from '../../api/apiClient';
import './BookingForm.css';

function BookingForm({ isOpen, onClose, roomData = null }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    checkIn: null,
    checkOut: null,
    name: '',
    email: '',
    phone: '',
    guests: 1
  });

  const handleDateChange = (name, date) => {
    setFormData(prev => {
      const next = { ...prev, [name]: date };
      if (name === 'checkIn' && next.checkOut && date && next.checkOut <= date) {
        next.checkOut = null;
      }
      return next;
    });
  };

  const handleGuestChange = (e) => {
    setFormData(prev => ({
      ...prev,
      guests: parseInt(e.target.value)
    }));
  };

  const handleDetailsChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatDateForApi = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.checkIn || !formData.checkOut) {
        alert('Please select both check-in and check-out dates');
        return;
      }
      if (formData.checkOut <= formData.checkIn) {
        alert('Check-out date must be after check-in date');
        return;
      }
    }
    if (step === 2) {
      if (!formData.name || !formData.email || !formData.phone) {
        alert('Please fill in all guest details');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!roomData?.id) {
        alert('Room information is missing. Please try again.');
        setLoading(false);
        return;
      }

      const bookingData = {
        roomId: roomData.id,
        checkInDate: formatDateForApi(formData.checkIn),
        checkOutDate: formatDateForApi(formData.checkOut),
        guestCount: formData.guests,
        guestName: formData.name,
        guestEmail: formData.email,
        guestPhone: formData.phone,
      };

      const response = await apiClient.createBooking(bookingData);
      alert('Booking submitted successfully! Booking ID: ' + response.id);
      handleClose();
    } catch (error) {
      const message = error?.message || 'Error submitting booking. Please try again.';
      alert(message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      checkIn: null,
      checkOut: null,
      name: '',
      email: '',
      phone: '',
      guests: 1
    });
    onClose();
  };

  if (!isOpen) return null;

  const checkInDate = formData.checkIn ? formData.checkIn.toLocaleDateString() : '-';
  const checkOutDate = formData.checkOut ? formData.checkOut.toLocaleDateString() : '-';

  return (
    <div className="booking-form-overlay" onClick={handleClose}>
      <div className="booking-form-modal" onClick={(e) => e.stopPropagation()}>
        <button className="booking-form-close" onClick={handleClose}>✕</button>

        <div className="booking-form-header">
          <h2>Book Your Stay</h2>
          {roomData && (
            <div className="room-details-preview">
              <img src={roomData.image} alt={roomData.title} className="preview-image" />
              <div className="preview-info">
                <p className="room-name">{roomData.title}</p>
                <p className="room-price">${roomData.price}/night</p>
                <p className="room-capacity">Capacity: {roomData.capacity} guests</p>
              </div>
            </div>
          )}
          <div className="step-indicator">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>
              <span>1</span>
              <p>Dates</p>
            </div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>
              <span>2</span>
              <p>Guest Info</p>
            </div>
            <div className={`step ${step >= 3 ? 'active' : ''}`}>
              <span>3</span>
              <p>Confirm</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="booking-form-content">
          {/* Step 1: Date Picker */}
          {step === 1 && (
            <div className="form-step">
              <h3>Select Your Dates</h3>
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="checkIn">Check-in Date</label>
                  <DatePicker
                    id="checkIn"
                    name="checkIn"
                    selected={formData.checkIn}
                    onChange={(date) => handleDateChange('checkIn', date)}
                    minDate={new Date()}
                    startDate={formData.checkIn}
                    endDate={formData.checkOut}
                    selectsStart
                    dateFormat="yyyy-MM-dd"
                    placeholderText="Select check-in date"
                    className="booking-date-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="checkOut">Check-out Date</label>
                  <DatePicker
                    id="checkOut"
                    name="checkOut"
                    selected={formData.checkOut}
                    onChange={(date) => handleDateChange('checkOut', date)}
                    minDate={formData.checkIn || new Date()}
                    startDate={formData.checkIn}
                    endDate={formData.checkOut}
                    selectsEnd
                    dateFormat="yyyy-MM-dd"
                    placeholderText="Select check-out date"
                    className="booking-date-input"
                    disabled={!formData.checkIn}
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="guests">Number of Guests</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleGuestChange}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Guest Details */}
          {step === 2 && (
            <div className="form-step">
              <h3>Guest Information</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleDetailsChange}
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleDetailsChange}
                  placeholder="john@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleDetailsChange}
                  placeholder="+1 234 567 8900"
                />
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div className="form-step">
              <h3>Confirm Your Booking</h3>
              <div className="confirmation-summary">
                {roomData && (
                  <div className="summary-section room-summary">
                    <h4>Room Details</h4>
                    <div className="room-summary-content">
                      <img src={roomData.image} alt={roomData.title} className="summary-image" />
                      <div>
                        <p className="room-title">{roomData.title}</p>
                        <p className="room-desc">{roomData.description}</p>
                        <p className="price">${roomData.price}/night</p>
                        <p className="bed-type">Bed: {roomData.bedType} | Area: {roomData.area}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="summary-section">
                  <h4>Booking Dates</h4>
                  <p><strong>Check-in:</strong> {checkInDate}</p>
                  <p><strong>Check-out:</strong> {checkOutDate}</p>
                </div>
                <div className="summary-section">
                  <h4>Number of Guests</h4>
                  <p>{formData.guests} {formData.guests === 1 ? 'Guest' : 'Guests'}</p>
                </div>
                <div className="summary-section">
                  <h4>Guest Information</h4>
                  <p><strong>Name:</strong> {formData.name}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Phone:</strong> {formData.phone}</p>
                </div>
              </div>
            </div>
          )}

          {/* Form Navigation */}
          <div className="form-actions">
            {step > 1 && (
              <button type="button" className="btn-secondary" onClick={handleBack}>
                Back
              </button>
            )}
            {step < 3 ? (
              <button type="button" className="btn-primary" onClick={handleNext}>
                Next
              </button>
            ) : (
              <button type="submit" className="btn-primary btn-confirm">
                Confirm Booking
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;
