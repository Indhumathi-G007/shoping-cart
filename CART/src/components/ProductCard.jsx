// src/components/ProductCard.js
import React from 'react';
import { useAppContext } from '../context/AppContext';

const ProductCard = ({ product }) => {
  const { viewProductDetails, addToCart } = useAppContext();
  
  return (
    <div className="product-card">
      <h3 style={{ margin: '5px 0' }}>{product.name}</h3>
      {/*  */}
      <p style={{ margin: '5px 0' }}>**₹{product.price.toLocaleString('en-IN')}**</p>
      
      {/* 🔴 Button OnClick View Selected Product */}
      <button 
        onClick={() => viewProductDetails(product)}
        style={{ marginRight: '10px' }}
      >
        View Details
      </button>
      
      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;