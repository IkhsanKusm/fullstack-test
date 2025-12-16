import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Logic: Tambah barang
  const addToCart = (product) => {
    setCartItems((prev) => {
      // Cek apakah barang sudah ada?
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        // Kalau ada, naikkan quantity-nya saja
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      // Kalau belum, masukkan barang baru
      return [...prev, { ...product, qty: 1 }];
    });
    alert("Masuk Keranjang!");
  };

  // Logic: Hapus barang
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Logic: Total Harga
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  // Logic: Kosongkan keranjang (setelah bayar)
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, totalPrice, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook biar gampang dipanggil
export const useCart = () => useContext(CartContext);