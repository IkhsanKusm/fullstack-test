/* eslint-disable no-unused-vars */
import React, { useState, useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { DATA_TRANSACTIONS } from '../api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
  const [filterType, setFilterType] = useState('yearly'); 

  // LOGIC UTAMA (Processing Data)
  const chartData = useMemo(() => {
    // 1. Menyiapkan Label & Wadah Data
    let labels = [];
    let dataValues = [];
    
    // Ambil waktu sekarang untuk patokan
    const today = new Date();
    const currentYear = 2025;
    const currentMonth = 11;

    if (filterType === 'yearly') {
      // --- LOGIC TAHUNAN ---
      labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      dataValues = new Array(12).fill(0);

      DATA_TRANSACTIONS.forEach((trx) => {
        const date = new Date(trx.date);
        if (date.getFullYear() === currentYear && trx.status === 'success') {
          const monthIndex = date.getMonth(); // 0-11
          dataValues[monthIndex] += trx.total;
        }
      });

    } else {
      // --- LOGIC BULANAN (Detail Harian) ---
      const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate(); // Cari total hari di bulan ini
      labels = Array.from({ length: daysInMonth }, (_, i) => i + 1); // [1, 2, ..., 31]
      dataValues = new Array(daysInMonth).fill(0);

      DATA_TRANSACTIONS.forEach((trx) => {
        const date = new Date(trx.date);
        if (
          date.getFullYear() === currentYear && 
          date.getMonth() === currentMonth && 
          trx.status === 'success'
        ) {
          const dayIndex = date.getDate() - 1;
          dataValues[dayIndex] += trx.total;
        }
      });
    }

    // 2. Return Format Chart.js
    return {
      labels,
      datasets: [
        {
          label: filterType === 'yearly' ? 'Pendapatan 2025 (Per Bulan)' : 'Pendapatan Desember (Per Hari)',
          data: dataValues,
          backgroundColor: filterType === 'yearly' ? 'rgba(59, 130, 246, 0.8)' : 'rgba(16, 185, 129, 0.8)', // Biru vs Hijau
          borderRadius: 4,
        }
      ]
    };
  }, [filterType]);

  // Hitung Total Pendapatan (Semua waktu)
  const totalRevenue = DATA_TRANSACTIONS
    .filter(t => t.status === 'success')
    .reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard Admin</h1>
          
          {/* Dropdown Filter */}
          <div className="flex items-center gap-3 bg-white p-2 rounded-lg shadow-sm border">
            <span className="text-gray-500 text-sm font-medium">Tampilkan:</span>
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-gray-100 border-none rounded px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none font-semibold text-gray-700 cursor-pointer"
            >
              <option value="yearly">Tahunan (Jan - Des)</option>
              <option value="monthly">Bulan Ini (Harian)</option>
            </select>
          </div>
        </div>

        {/* Ringkasan Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm mb-1">Total Pendapatan</h3>
            <p className="text-3xl font-bold text-green-600">Rp {totalRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm mb-1">Total Transaksi</h3>
            <p className="text-3xl font-bold text-blue-600">{DATA_TRANSACTIONS.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="text-gray-500 text-sm mb-1">Status Pending</h3>
             <p className="text-3xl font-bold text-orange-500">
               {DATA_TRANSACTIONS.filter(t => t.status === 'pending').length}
             </p>
          </div>
        </div>

        {/* Chart Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <h3 className="text-xl font-bold mb-6 text-gray-800 border-b pb-4">
            Grafik Penjualan
          </h3>
          <div className="h-80">
            <Bar 
              data={chartData} 
              options={{ 
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'top' },
                },
                scales: {
                  y: { beginAtZero: true }
                }
              }} 
            />
          </div>
        </div>

        {/* Tabel Transaksi */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-700">Riwayat Transaksi Terbaru</h3>
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="px-6 py-3">ID Order</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Tanggal</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {DATA_TRANSACTIONS.map((trx) => (
                <tr key={trx.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium text-gray-900">{trx.id}</td>
                  <td className="px-6 py-4">{trx.user}</td>
                  <td className="px-6 py-4 text-gray-500">{trx.date}</td>
                  <td className="px-6 py-4 font-medium">Rp {trx.total.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      trx.status === 'success' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {trx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;