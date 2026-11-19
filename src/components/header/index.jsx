import React, { useState }   from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Header() {
  const cart = useSelector((state) => state.counter.value);

  return (
      <nav className="flex justify-between z-50 items-center mx-auto w-[1530px] border-t border-b sticky top-0 bg-gray-500/95 backdrop-blur-md shadow-sm">
        <div className="container p-[16px] mx-auto">
          <div className="flex justify-between items-center">
            <div>
              <Link to="/">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center">ONE LIFESTYLE</h1>
              </Link>
            </div>
            <div className="hidden md:flex space-x-8 gap-[19px]">
              <Link to="/" className="relative text-[17px] py-[10px] px-[20px] cursor-pointer overflow-hidden group">
                <span className="relative z-10">HOME</span>
                <div className="absolute inset-0 bg-red-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-in-out"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white group-hover:opacity-100 opacity-0 transition-opacity duration-400 ease-in-out z-20">
            HOME
                </span>
              </Link> 
              <Link to="/shop" className="relative text-[17px] py-[10px] px-[20px] cursor-pointer overflow-hidden group">
                <span className="relative z-10">SHOP</span>
                <div className="absolute inset-0 bg-green-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-in-out"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white group-hover:opacity-100 opacity-0 transition-opacity duration-400 ease-in-out z-20">
                  SHOP
                </span>
              </Link>
              <Link to="/blog" className="relative text-[17px] py-[10px] px-[20px] cursor-pointer overflow-hidden group">
                <span className="relative z-10">BLOG</span>
                <div className="absolute inset-0 bg-orange-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-in-out"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white group-hover:opacity-100 opacity-0 transition-opacity duration-400 ease-in-out z-20">
                  BLOG
                </span>
              </Link>
            
              <Link to="/fashion" className="relative text-[17px] py-[10px] px-[20px] cursor-pointer overflow-hidden group">
                <span className="relative z-10">FASHION</span>
                <div className="absolute inset-0 bg-blue-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-in-out"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white group-hover:opacity-100 opacity-0 transition-opacity duration-400 ease-in-out z-20">
                FASHION
                </span>    
              </Link>
              <Link to="/contact" className="relative text-[17x] py-[10px] px-[20px] cursor-pointer overflow-hidden group">
                <span className="relative z-10"> CONTACT</span>
                <div className="absolute inset-0 bg-red-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-in-out"></div>
                <span className="absolute inset-0 flex items-center justify-center text-white group-hover:opacity-100 opacity-0 transition-opacity duration-400 ease-in-out z-20">
                 CONTACT
                </span>
              </Link>
            </div> 
            <div className="flex gap-8 items-center">
          
              <div className="text-[18px]">   
                CART
                <sup className="text-[22px] p-[6px]">{cart}</sup>
              </div>
            </div>
          </div>
        </div>
      </nav>
  );
}

export default Header;
   