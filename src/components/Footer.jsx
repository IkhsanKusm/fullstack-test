import { Twitter, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Kolom 1: Brand & Desc */}
        <div className="space-y-6">
          <div className="flex items-center gap-1">
             <span className="text-2xl font-bold tracking-wide">cyber</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            We are a residential interior design firm located in Portland. Our boutique-studio offers more than
          </p>
          <div className="flex space-x-6 pt-4">
            <Twitter className="w-5 h-5 cursor-pointer hover:text-gray-300" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-gray-300" />
            <Instagram className="w-5 h-5 cursor-pointer hover:text-gray-300" /> 
          </div>
        </div>

        {/* Kolom 2: Services */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Services</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white">Bonus program</a></li>
            <li><a href="#" className="hover:text-white">Gift cards</a></li>
            <li><a href="#" className="hover:text-white">Credit and payment</a></li>
            <li><a href="#" className="hover:text-white">Service contracts</a></li>
            <li><a href="#" className="hover:text-white">Non-cash account</a></li>
            <li><a href="#" className="hover:text-white">Payment</a></li>
          </ul>
        </div>

        {/* Kolom 3: Assistance */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Assistance to the buyer</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white">Find an order</a></li>
            <li><a href="#" className="hover:text-white">Terms of delivery</a></li>
            <li><a href="#" className="hover:text-white">Exchange and return of goods</a></li>
            <li><a href="#" className="hover:text-white">Guarantee</a></li>
            <li><a href="#" className="hover:text-white">Frequently asked questions</a></li>
            <li><a href="#" className="hover:text-white">Terms of use of the site</a></li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;