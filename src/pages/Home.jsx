import React from 'react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

// DATA DUMMY
const PRODUCTS = [
  { 
    id: 1, 
    name: "Apple iPhone 14 Pro Max 128GB Deep Purple (MQ9T3RX/A)", 
    price: 1399, 
    image: "https://ibox.co.id/media/catalog/product/i/p/iphone_14_pro_max_deep_purple_pdp_image_position-1a__wwen_1.jpg"
  },
  { 
    id: 2, 
    name: "Blackmagic Pocket Cinema Camera 6k", 
    price: 2535, 
    image: "https://images.blackmagicdesign.com/images/products/blackmagicpocketcinemacamera/gallery/pro-camera/gallery-1.jpg?_v=1565313936" 
  },
  { 
    id: 3, 
    name: "Apple Watch Series 9 GPS 41mm Starlight Aluminium", 
    price: 399, 
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/watch-s9-alum-starlight-nc-se_ALLOW_MC_USER_FONTS?wid=890&hei=890&fmt=jpeg&qlt=90&.v=1693557991978" 
  },
  { 
    id: 4, 
    name: "AirPods Max Silver", 
    price: 549, 
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airpods-max-silver-select-202011?wid=940&hei=1112&fmt=png-alpha&.v=1604021221000" 
  },
];

const Home = () => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white min-h-screen pb-20">
      
      {/* 1. HERO BANNER */}
      <section className="bg-[#211C24] text-white py-20 px-6 mb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
            <div className="space-y-4">
                <p className="text-gray-400 font-semibold">Pro.Beyond.</p>
                <h1 className="text-6xl font-thin tracking-tighter">IPhone 14 <span className="font-bold">Pro</span></h1>
                <p className="text-gray-400 text-lg">Created to change everything for the better. For everyone</p>
                <button className="mt-4 px-8 py-3 border border-white text-white rounded hover:bg-white hover:text-black transition">
                    Shop Now
                </button>
            </div>
            {/* Image Placeholder Banner */}
            <div className="hidden md:block w-1/3">
                 <img src="https://ibox.co.id/media/catalog/product/i/p/iphone_14_pro_deep_purple_pdp_image_position-1a__wwen.jpg" className="w-full object-contain" alt="Hero" />
            </div>
        </div>
      </section>

      {/* 2. PRODUCT GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Tab Kategori */}
        <div className="flex gap-8 mb-8 text-gray-500 font-medium border-b pb-4">
            <span className="text-black border-b-2 border-black pb-4 cursor-pointer">New Arrival</span>
            <span className="hover:text-black cursor-pointer">Bestseller</span>
            <span className="hover:text-black cursor-pointer">Featured Products</span>
        </div>

        {/* Grid Kartu */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} onBuy={addToCart} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Home;