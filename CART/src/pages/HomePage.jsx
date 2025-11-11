// src/pages/HomePage.js
import React from 'react';
import { getProducts } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const products = getProducts();

  return (
    <div className="page-container">
      <h1> Featured Products</h1>
      <div className="product-list-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;