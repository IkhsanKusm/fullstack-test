import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Search, Heart, ShoppingCart, User } from 'lucide-react';

const Navbar = () => {
  const { cartItems } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* 1. LOGO */}
          <Link to="/" className="flex items-center gap-1">
            
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-black fill-current">
               <path d="M2 2L10 18L22 2H2Z" stroke="black" strokeWidth="2" fill="none"/>
            </svg>
            <span className="text-2xl font-bold text-black tracking-wide">cyber</span>
          </Link>

          {/* 2. SEARCH BAR */}
          <div className="hidden md:flex flex-1 mx-12">
            <div className="relative w-full max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-gray-400" />
              </span>
              <input 
                type="text" 
                placeholder="Search" 
                className="w-full bg-[#F5F5F5] text-gray-700 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-black/5"
              />
            </div>
          </div>

          {/* 3. MENU & ICONS (Sesuai Header Top.png) */}
          <div className="flex items-center space-x-8">
            {/* Text Links */}
            <div className="hidden lg:flex space-x-8 text-base font-medium text-gray-600">
              <Link to="/" className="hover:text-black transition">Home</Link>
              <Link to="/about" className="hover:text-black transition">About</Link>
              <Link to="/contact" className="hover:text-black transition">Contact Us</Link>
              <Link to="/blog" className="hover:text-black transition">Blog</Link>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button className="text-black hover:text-gray-600"><Heart className="w-6 h-6" /></button>
              
              <Link to="/cart" className="relative text-black hover:text-gray-600">
                <ShoppingCart className="w-6 h-6" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </Link>
              
              <Link to="/admin" className="text-black hover:text-gray-600"><User className="w-6 h-6" /></Link>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;