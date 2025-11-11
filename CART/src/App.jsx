// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentProcessingPage from './pages/PaymentProcessingPage';
import CartSidebar from './components/CartSidebar';
import './App.css';

function App() {
  return (
    <AppProvider>
      <CartSidebar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment-processing" element={<PaymentProcessingPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AppProvider>
  );
}

export default App;
