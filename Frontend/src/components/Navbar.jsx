import React from 'react';
import { Search, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ onSearch }) => {
  return (
    <nav className="bg-white border-b border-gray-100 py-3 px-4 md:px-12 flex items-center justify-between sticky top-0 z-40">
      <Link to="/" className="flex items-center gap-1.5 md:gap-2">
        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[linear-gradient(135deg,#a855f7_0%,#6366f1_100%)] flex items-center justify-center shadow-sm shrink-0">
          <Star size={12} className="text-white fill-white md:size-[14px]" />
        </div>
        <span className="text-base md:text-lg font-medium tracking-tight text-gray-500 whitespace-nowrap">
          Review<span className="text-primary font-bold">&</span><span className="text-black font-extrabold">RATE</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center border border-gray-200 rounded-md px-3 py-1.5 w-1/2 max-w-xl group focus-within:border-primary/50 transition-all shadow-sm">
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent border-none focus:outline-none w-full text-sm text-gray-600 placeholder:text-gray-300"
          onChange={(e) => onSearch && onSearch(e.target.value)}
        />
        <Search size={18} className="text-primary cursor-pointer hover:scale-110 transition-transform" />
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        <button className="text-gray-800 font-medium hover:text-primary transition-colors text-xs md:text-sm">SignUp</button>
        <button className="text-gray-800 font-medium hover:text-primary transition-colors text-xs md:text-sm">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
