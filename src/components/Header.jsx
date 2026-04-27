import { useState } from "react";
import { ShoppingCart, Search, Menu, X, User, Heart, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Header({ user, isAdmin, onSearch, searchQuery, onSignIn, onAdminPortal }) {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-saffron-100">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-maroon-800 to-maroon-600 text-white text-xs py-1.5 px-4 text-center">
        <p>🕉️ Free shipping on orders above Rs. 999 | Use code <span className="font-bold text-gold-300">PUJA10</span> for 10% off</p>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="text-3xl">🪔</div>
            <div>
              <h1 className="font-playfair text-xl font-bold text-maroon-800 leading-none">
                मंगलम् पूजा पसल
              </h1>
              <p className="text-[10px] text-saffron-600 font-medium tracking-wider uppercase">
                Sacred Items & Supplies
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className={`hidden md:flex flex-1 max-w-xl relative transition-all duration-200 ${searchFocused ? "scale-[1.02]" : ""}`}>
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Search puja items, diyas, incense..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border-2 border-saffron-200 focus:border-saffron-500 focus:outline-none bg-saffron-50/50 text-sm transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-3">
            <button className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:text-maroon-700 transition-colors rounded-lg hover:bg-saffron-50">
              <Heart className="w-4 h-4" />
              <span className="hidden lg:inline">Wishlist</span>
            </button>
            <button
              onClick={onAdminPortal}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm ${isAdmin ? 'text-white bg-maroon-700 hover:bg-maroon-800' : 'text-gray-600 hover:text-maroon-700 hover:bg-saffron-50'} transition-colors rounded-full ${isAdmin ? 'bg-gradient-to-r from-maroon-700 to-maroon-600' : ''}`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden lg:inline">{isAdmin ? 'Admin Portal' : 'Admin'}</span>
            </button>
            <button
              onClick={onSignIn}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:text-maroon-700 transition-colors rounded-lg hover:bg-saffron-50"
            >
              <User className="w-4 h-4" />
              <span className="hidden lg:inline">Account</span>
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium bg-gradient-to-r from-saffron-500 to-saffron-600 text-white rounded-full hover:from-saffron-600 hover:to-saffron-700 transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-maroon-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-maroon-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pb-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search puja items..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border-2 border-saffron-200 focus:border-saffron-500 focus:outline-none bg-saffron-50/50 text-sm"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
