// src/pages/PaymentProcessingPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const PaymentProcessingPage = () => {
    const navigate = useNavigate();
    const { clearCart } = useAppContext();
    
    React.useEffect(() => {
        // Simulate a delay for payment processing
        const timer = setTimeout(() => {
            alert("Payment successful! Your order has been placed.");
            clearCart();
            navigate('/'); // 🔴 Go to Home after payment
        }, 3000); // 3-second delay
        
        return () => clearTimeout(timer);
    }, [navigate, clearCart]);

    return (
        <div className="page-container" style={{ textAlign: 'center' }}>
            <h1>⏳ Processing Payment...</h1>
            <p>Please do not close this window. You will be redirected shortly.</p>
        </div>
    );
};

export default PaymentProcessingPage;