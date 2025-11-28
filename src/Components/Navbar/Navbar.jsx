import React, { useState } from "react";
import Logo from "../../assets/logo.png";
import { IoSearch } from "react-icons/io5";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";

const Navbar = ({
  handleScroll,
  setSearchTerm,
  isScrolled,
  handlepanel,
  totalItems,
  wishList,
}) => {

  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <header
      className={`bg-white fixed top-0 left-0 right-0 z-30 ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <nav className="max-w-[1300px] px-5 md:px-12 mx-auto h-[14vh] flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex w-14 h-14 bg-zinc-100 rounded-full p-2">
          <img src={Logo} className="w-full h-full object-contain" />
        </a>

        {/* Desktop Search */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex p-1 rounded-full border-2 border-blue-600">
            <input
              type="text"
              placeholder="Search...."
              className="h-[5vh] pl-4 flex-1 focus:outline-none"
              onFocus={handleScroll}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="w-10 h-10 flex justify-center items-center bg-blue-600 text-white rounded-full">
              <IoSearch />
            </button>
          </div>

          {/* Wishlist */}
          <button
            className="text-[1.7rem] text-zinc-800 relative"
            onClick={() => handlepanel("wishlist")}
          >
            <GoHeartFill />
            {wishList.length > 0 && (
              <span className="absolute top-4 right-3 bg-red-600 text-white text-[13px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {wishList.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            className="text-[1.7rem] text-zinc-800 relative"
            onClick={() => handlepanel("cart")}
          >
            <HiShoppingBag />
            {totalItems > 0 && (
              <span className="absolute top-4 right-4 bg-red-600 text-white text-[13px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Icons */}
        <div className="flex md:hidden items-center gap-4">

          {/* Mobile Search Button */}
          <button
            className="text-2xl text-zinc-800"
            onClick={() => setShowMobileSearch(!showMobileSearch)}
          >
            <IoSearch />
          </button>

          {/* Wishlist */}
          <button
            className="text-2xl text-zinc-800 relative"
            onClick={() => handlepanel("wishlist")}
          >
            <GoHeartFill />
            {wishList.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[12px] w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                {wishList.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            className="text-2xl text-zinc-800 relative"
            onClick={() => handlepanel("cart")}
          >
            <HiShoppingBag />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[12px] w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Search Input */}
      {showMobileSearch && (
        <div className="md:hidden w-full px-5 pb-4">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full h-[6vh] px-4 border-2 border-blue-600 rounded-full focus:outline-none"
            onClick={handleScroll}   // scroll to products section
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      )}
    </header>
  );
};

export default Navbar;
