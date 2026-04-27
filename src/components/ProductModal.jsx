import { X, ShoppingCart, Star, Truck, Shield, RefreshCw, Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col md:flex-row">
            {/* Image Section */}
            <div className="md:w-1/2 relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 md:h-full object-cover md:rounded-l-3xl rounded-t-3xl md:rounded-tr-none"
              />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              {product.badge && (
                <span className="absolute top-4 left-4 bg-gradient-to-r from-maroon-600 to-maroon-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-md">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Details Section */}
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
              <span className="text-xs text-saffron-600 font-semibold uppercase tracking-wider">
                {product.category}
              </span>

              <h2 className="font-playfair text-2xl font-bold text-gray-900 mt-2 mb-3">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-gold-400 text-gold-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-3xl font-bold text-maroon-700">
                  Rs. {product.price}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      Rs. {product.originalPrice}
                    </span>
                    <span className="bg-green-100 text-green-700 text-sm font-semibold px-2.5 py-0.5 rounded-full">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Stock */}
              <div className="mb-6">
                {product.stock > 20 ? (
                  <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span className="text-orange-600 text-sm font-medium flex items-center gap-1">
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                    Low Stock - Only {product.stock} left
                  </span>
                )}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-gray-700">Quantity:</span>
                <div className="flex items-center gap-1 bg-saffron-50 rounded-full border border-saffron-200 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-saffron-200 rounded-full transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-2 hover:bg-saffron-200 rounded-full transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-base transition-all active:scale-[0.98] shadow-lg mb-6 ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-gradient-to-r from-saffron-500 to-saffron-600 text-white hover:from-saffron-600 hover:to-saffron-700"
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {added ? "Added to Cart! ✓" : `Add to Cart - Rs. ${product.price * quantity}`}
              </button>

              {/* Features */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="flex flex-col items-center gap-1 p-3 bg-saffron-50 rounded-xl">
                  <Truck className="w-4 h-4 text-saffron-600" />
                  <span className="text-xs text-gray-600">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center gap-1 p-3 bg-saffron-50 rounded-xl">
                  <Shield className="w-4 h-4 text-saffron-600" />
                  <span className="text-xs text-gray-600">Authentic</span>
                </div>
                <div className="flex flex-col items-center gap-1 p-3 bg-saffron-50 rounded-xl">
                  <RefreshCw className="w-4 h-4 text-saffron-600" />
                  <span className="text-xs text-gray-600">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
