import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (!isCartOpen) return null;

  const shipping = totalPrice >= 999 ? 0 : 99;
  const grandTotal = totalPrice + shipping;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-saffron-100 bg-gradient-to-r from-saffron-50 to-white">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-saffron-600" />
            <h2 className="font-playfair text-lg font-bold text-gray-900">
              Your Cart
            </h2>
            <span className="bg-saffron-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
              {totalItems}
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-saffron-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="font-playfair text-xl font-semibold text-gray-800 mb-2">
                Your cart is empty
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Add some sacred items to begin your puja shopping
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="bg-gradient-to-r from-saffron-500 to-saffron-600 text-white px-6 py-2.5 rounded-full font-medium hover:from-saffron-600 hover:to-saffron-700 transition-all"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 bg-saffron-50/50 rounded-xl p-3 border border-saffron-100"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-gray-900 truncate">
                    {item.name}
                  </h4>
                  <p className="text-saffron-700 font-bold text-sm mt-1">
                    Rs. {item.price}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 bg-white rounded-full border border-saffron-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-saffron-100 rounded-full transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-saffron-100 rounded-full transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-maroon-700">
                        Rs. {item.price * item.quantity}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-saffron-100 p-5 bg-gradient-to-b from-white to-saffron-50/50 space-y-3">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-medium">Rs. {totalPrice}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-600 font-medium" : "font-medium"}>
                  {shipping === 0 ? "FREE ✨" : `Rs. ${shipping}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-saffron-600">
                  Add Rs. {999 - totalPrice} more for free shipping!
                </p>
              )}
              <div className="flex justify-between text-lg font-bold text-maroon-800 pt-2 border-t border-saffron-200">
                <span>Total</span>
                <span>Rs. {grandTotal}</span>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-maroon-700 to-maroon-600 text-white py-3.5 rounded-full font-semibold text-base hover:from-maroon-800 hover:to-maroon-700 transition-all shadow-lg active:scale-[0.98]">
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => setIsCartOpen(false)}
                className="flex-1 py-2.5 rounded-full text-sm font-medium text-gray-600 hover:bg-saffron-100 border border-saffron-200 transition-colors"
              >
                Continue Shopping
              </button>
              <button
                onClick={clearCart}
                className="py-2.5 px-4 rounded-full text-sm font-medium text-red-500 hover:bg-red-50 border border-red-200 transition-colors"
              >
                Clear All
              </button>
            </div>

            {/* Payment Icons */}
            <div className="flex items-center justify-center gap-3 pt-2 text-xs text-gray-400">
              <span>💳 Khalti</span>
              <span>•</span>
              <span>📱 eSewa</span>
              <span>•</span>
              <span>🏦 Bank Transfer</span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
