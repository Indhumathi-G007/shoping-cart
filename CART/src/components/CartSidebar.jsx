// src/components/CartSidebar.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const CartSidebar = () => {
  const { 
    cartItems, 
    removeFromCart, 
    selectedProduct, 
    viewProductDetails,
    isSidebarOpen, 
    setIsSidebarOpen
  } = useAppContext();
  
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      setIsSidebarOpen(false); // Close sidebar before navigating
      navigate('/checkout'); 
    } else {
      alert('Your cart is empty!');
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button 
        className="cart-toggle-btn" 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        🛒 Cart ({cartItems.length})
      </button>

      {/* Sidebar Content */}
      <div className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => { setIsSidebarOpen(false); viewProductDetails(null); }}>
          &times;
        </button>
        
        {/* --- Selected Product Details Section (View on Click) --- */}
        {selectedProduct && (
          <div className="sidebar-section product-details">
            <h4>**Selected Product Details**</h4>
            <p className="product-name">{selectedProduct.name}</p>
            <p className="product-desc">{selectedProduct.description}</p>
            <p className="product-price">Price: **₹{selectedProduct.price.toLocaleString('en-IN')}**</p>
            <button onClick={() => { 
                useAppContext().addToCart(selectedProduct); 
                viewProductDetails(null); // Clear selected product view
            }}>
              Add to Cart
            </button>
          </div>
        )}

        {/* --- Cart Items Section --- */}
        <div className="sidebar-section cart-items">
          <h3>Shopping Cart</h3>
          {cartItems.length === 0 ? (
            <p>The cart is empty. Add some products!</p>
          ) : (
            <>
              <ul>
                {cartItems.map(item => (
                  <li key={item.id}>
                    {item.name} x {item.quantity} - ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                  </li>
                ))}
              </ul>
              <div className="cart-summary">
                <h4>Total: **₹{total.toLocaleString('en-IN')}**</h4>
                <button 
                  className="checkout-btn" 
                  onClick={handleCheckout}
                >
                  Proceed to Buy
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;