import React, { useState, createContext, useContext } from 'react';


const MOCK_PRODUCTS = [
  { id: 1, name: "Smartphone", price: 12500, description: "A high-end device with a great camera.", image: "smartphone.jpg" },
  { id: 2, name: "Wireless Headphones", price: 2999, description: "Noise-cancelling, long-lasting battery.", image: "headphones.jpg" },
  { id: 3, name: "Smartwatch", price: 4500, description: "Fitness tracking and health monitoring.", image: "smartwatch.jpg" },
];

const AppContext = createContext();
export const useAppContext = () => useContext(AppContext);
export const getProducts = () => MOCK_PRODUCTS;

export const AppProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    setIsSidebarOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };
  
  const clearCart = () => setCartItems([]);

  const viewProductDetails = (product) => {
    setSelectedProduct(product);
    setIsSidebarOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        selectedProduct,
        viewProductDetails,
        isSidebarOpen,
        setIsSidebarOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};