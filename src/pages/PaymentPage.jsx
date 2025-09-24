import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useUser } from '../App';
import './PaymentPage.css';

const PaymentPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { bookings, setBookings } = useUser();

  const bookingId = parseInt(searchParams.get('bookingId'));
  const amount = searchParams.get('amount');
  const duration = searchParams.get('duration') || 60;

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const found = bookings.find(b => b.id === bookingId);
    setBooking(found);
  }, [bookingId, bookings]);

  const validateCardDetails = () => {
    const cleanCardNumber = cardNumber.replace(/\s|-/g, '');
    const isCardValid = /^\d{16}$/.test(cleanCardNumber);
    const isExpiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
    const isCvvValid = /^\d{3,4}$/.test(cvv);
    return isCardValid && isExpiryValid && isCvvValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cardNumber || !expiry || !cvv) {
      alert('Please fill in all payment details.');
      return;
    }

    if (!validateCardDetails()) {
      alert('Please enter valid card details.');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      alert('Payment successful!');

      // Update paid status for booking
      const updatedBooking = {
        ...booking,
        paid: true
      };

      setBookings(prev =>
        prev.map(b => b.id === bookingId ? updatedBooking : b)
      );

      navigate('/learner-dashboard');
    }, 2000);
  };

  if (!booking) {
    return (
      <div className="payment-page">
        <div className="payment-container">
          <h2>Booking Not Found</h2>
          <p>The booking you're trying to pay for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-container">
        <h2>Secure Payment</h2>

        <div className="payment-summary">
          <p><strong>Booking ID:</strong> {bookingId}</p>
          <p><strong>Total Amount:</strong> ₹{amount}</p>
          <p><strong>Duration:</strong> {duration} minutes</p>
        </div>

        <form className="payment-form" onSubmit={handleSubmit}>
          <label htmlFor="cardNumber">Card Number</label>
          <input
            id="cardNumber"
            type="text"
            placeholder="1234-5678-9012-3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value.replace(/[^\d-]/g, ''))}
            maxLength={19}
            required
          />

          <label htmlFor="expiry">Expiry Date (MM/YY)</label>
          <input
            id="expiry"
            type="text"
            placeholder="MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value.replace(/[^\d/]/g, ''))}
            maxLength={5}
            required
          />

          <label htmlFor="cvv">CVV</label>
          <input
            id="cvv"
            type="password"
            placeholder="123"
            value={cvv}
            onChange={(e) => setCvv(e.target.value.replace(/[^\d]/g, ''))}
            maxLength={4}
            required
          />

          <button className="btn btn-primary" type="submit" disabled={isProcessing}>
            {isProcessing ? 'Processing...' : `Pay ₹${amount}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
