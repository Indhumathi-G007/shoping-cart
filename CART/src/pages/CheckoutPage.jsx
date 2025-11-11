// src/pages/CheckoutPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const CheckoutPage = () => {
  const { cartItems } = useAppContext();
  const navigate = useNavigate();
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  //  Buy OnClick PhonePe / GPay (SIMULATED)
  const handlePayment = (method) => {
    alert(`Initiating payment via ${method} for ₹${totalAmount}. 
    (In a real app, a secure backend would handle this.)`);
    
    // Redirect to the simulated processing page
    navigate('/payment-processing', { state: { method, totalAmount } });
  };

  //  Go to Home
  const handleGoHome = () => {
      navigate('/');
  };

  if (cartItems.length === 0) {
      return (
          <div className="page-container" style={{ textAlign: 'center' }}>
              <h2>Your Cart is Empty!</h2>
              <button onClick={handleGoHome}>Go Shopping</button>
          </div>
      );
  }

  return (
    <div className="page-container">
      <h1>💸 Checkout Summary</h1>
      <div className="order-summary">
        {cartItems.map(item => (
          <p key={item.id}>{item.name} x {item.quantity} - **₹{(item.price * item.quantity).toLocaleString('en-IN')}**</p>
        ))}
        <hr/>
        <h2>**Grand Total: ₹{totalAmount.toLocaleString('en-IN')}**</h2>
      </div>

      <h3 style={{ marginTop: '20px' }}>Select Payment Method:</h3>
      <div className="payment-options">
        <button 
          onClick={() => handlePayment('PhonePe')} 
          className="payment-btn phonepe"
        >
           Pay with PhonePe
        </button>
        <button 
          onClick={() => handlePayment('Google Pay')} 
          className="payment-btn gpay"
        >
           Pay with Google Pay
        </button>
      </div>

      <button onClick={handleGoHome} style={{ marginTop: '30px' }}>
        Go Back to Home
      </button>
    </div>
  );
};

export default CheckoutPage;