import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  // Load Script Snap Midtrans
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
    script.setAttribute('data-client-key', 'SB-Mid-client-keghuFup8r_gHuy1');
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const processPayment = async () => {
    try {
      // 1. Siapkan data order
      const orderData = {
        order_id: "ORDER-" + new Date().getTime(),
        gross_amount: totalPrice,
        items: cartItems,
      };

      // 2. Tembak API Backend
      const response = await fetch('http://localhost:3000/api/payment/create-transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();

      // 3. Munculkan Snap Popup
      if (data.token) {
        window.snap.pay(data.token, {
          onSuccess: function(result) {
            alert("Pembayaran Berhasil!");
            clearCart();
            navigate('/admin');
          },
          onPending: function(result) { alert("Menunggu Pembayaran..."); },
          onError: function(result) { alert("Pembayaran Gagal!"); }
        });
      }

    } catch (error) {
      console.error("Error Payment:", error);
      alert("Gagal memproses pembayaran. Pastikan Backend menyala!");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Konfirmasi Pembayaran</h2>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span>Jumlah Barang</span>
          <span>{cartItems.length} Item</span>
        </div>
        <div className="flex justify-between text-xl font-bold border-t pt-3">
          <span>Total Tagihan</span>
          <span>Rp {totalPrice.toLocaleString()}</span>
        </div>
      </div>

      <button 
        onClick={processPayment}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition transform hover:scale-105">
        Bayar via Midtrans
      </button>
    </div>
  );
};

export default Checkout;