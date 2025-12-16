import { Heart } from 'lucide-react';

const ProductCard = ({ product, onBuy }) => {
  return (
    <div className="bg-[#F6F6F6] rounded-xl p-4 relative group hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center h-full">
      
      {/* Icon Heart */}
      <button className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition">
        <Heart className="w-6 h-6" />
      </button>

      {/* Gambar Produk */}
      <div className="w-40 h-40 mb-4 mt-6 flex items-center justify-center">
        <img src={product.image} alt={product.name} className="max-h-full object-contain mix-blend-multiply" />
      </div>

      {/* Detail Produk */}
      <div className="flex flex-col flex-grow w-full justify-between">
        <div>
          <h3 className="text-base font-medium text-black line-clamp-2 px-2">
            {product.name}
          </h3>
          <p className="text-2xl font-bold text-black mt-2 mb-4">
            ${product.price}
          </p>
        </div>

        {/* Tombol Buy Now (Hitam, Rounded) */}
        <button 
          onClick={() => onBuy(product)}
          className="bg-black text-white w-full py-3 rounded-lg font-medium hover:bg-gray-800 transition">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;