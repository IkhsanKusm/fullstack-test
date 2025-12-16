// Data Dummy
export const DATA_PRODUCTS = [
  { id: 1, name: "Headphone Sony", price: 2500000, category: "Electronics", image: "..." },
  { id: 2, name: "Nike Air Jordan", price: 3500000, category: "Fashion", image: "..." },
  { id: 3, name: "Meja Kerja", price: 1200000, category: "Furniture", image: "..." },
];

export const DATA_TRANSACTIONS = [
  { id: "TRX-1", user: "User A", date: "2023-10-01", total: 2500000, status: "success" },
  { id: "TRX-2", user: "User B", date: "2023-11-15", total: 1200000, status: "pending" },
  { id: "TRX-3", user: "User C", date: "2023-12-05", total: 3500000, status: "success" },
];

// Simulasi Fetch API (Pura-pura loading)
export const fetchProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(DATA_PRODUCTS), 500);
  });
};