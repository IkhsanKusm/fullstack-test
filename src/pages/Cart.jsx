import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Arahkan ke proses pembayaran
    navigate('/checkout'); 
  };

  if (cartItems.length === 0) {
    return <div className="p-10 text-center text-gray-500">Keranjang Kosong :(</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Keranjang Belanja</h1>
      
      {/* List Barang */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between items-center border-b py-4 last:border-0">
            <div className="flex items-center gap-4">
               {/* Gambar Dummy */}
              <div className="w-16 h-16 bg-gray-200 rounded"></div>
              <div>
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.qty} x Rp {item.price.toLocaleString()}</p>
              </div>
            </div>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-700 text-sm">
              Hapus
            </button>
          </div>
        ))}
      </div>

      {/* Summary Total */}
      <div className="flex justify-end items-center gap-6">
        <div className="text-xl font-bold">Total: Rp {totalPrice.toLocaleString()}</div>
        <button 
          onClick={handleCheckout}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 font-semibold">
          Checkout Sekarang
        </button>
      </div>
    </div>
  );
};

export default Cart;