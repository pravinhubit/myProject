import { useState, useMemo, useRef } from "react";
import { SlidersHorizontal, ArrowUpDown, Package } from "lucide-react";
import { CartProvider } from "./context/CartContext";
import { UserProvider, useUser } from "./context/UserContext";
import { products } from "./data/products";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import CategoryBar from "./components/CategoryBar";
import FeaturesSection from "./components/FeaturesSection";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import ProductModal from "./components/ProductModal";
import SignInModal from "./components/SignInModal";
import Footer from "./components/Footer";
import AdminPortal from "./components/AdminPortal";

function AppContent() {
  const { user, isAdmin } = useUser();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [productItems, setProductItems] = useState(products);
  const productsRef = useRef(null);

  const filteredProducts = useMemo(() => {
    let filtered = [...productItems];

    // Category filter
    if (activeCategory !== "all") {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // featured: show items with badges first
        filtered.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    }

    return filtered;
  }, [productItems, searchQuery, activeCategory, sortBy]);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAdminClick = () => {
    if (isAdmin) {
      setIsAdminOpen(true);
    } else {
      setIsSignInOpen(true);
    }
  };

  if (isAdminOpen) {
    return (
      <AdminPortal
        products={productItems}
        setProducts={setProductItems}
        onClose={() => setIsAdminOpen(false)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        user={user}
        isAdmin={isAdmin}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
        onSignIn={() => setIsSignInOpen(true)}
        onAdminPortal={handleAdminClick}
      />
      <HeroBanner onShopNow={scrollToProducts} />
      <FeaturesSection />
      <CategoryBar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Products Section */}
      <main ref={productsRef} className="flex-1 bg-gradient-to-b from-saffron-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-gray-900">
                {activeCategory === "all"
                  ? "All Puja Items"
                  : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}`}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {filteredProducts.length} products found
                {searchQuery && (
                  <span>
                    {" "}for &ldquo;<span className="font-medium text-saffron-600">{searchQuery}</span>&rdquo;
                  </span>
                )}
              </p>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-white border border-saffron-200 rounded-full px-4 py-2 shadow-sm">
                <ArrowUpDown className="w-4 h-4 text-saffron-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm bg-transparent border-none outline-none cursor-pointer text-gray-700 pr-2"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">Alphabetical</option>
                </select>
              </div>
              <button className="flex items-center gap-2 bg-white border border-saffron-200 rounded-full px-4 py-2.5 shadow-sm text-sm text-gray-700 hover:bg-saffron-50 transition-colors">
                <SlidersHorizontal className="w-4 h-4 text-saffron-500" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Package className="w-16 h-16 text-saffron-300 mb-4" />
              <h3 className="font-playfair text-xl font-semibold text-gray-700 mb-2">
                No products found
              </h3>
              <p className="text-gray-500 text-sm mb-4 max-w-md">
                We couldn&apos;t find any items matching your search. Try adjusting your filters or browse all categories.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="bg-gradient-to-r from-saffron-500 to-saffron-600 text-white px-6 py-2.5 rounded-full font-medium hover:from-saffron-600 hover:to-saffron-700 transition-all"
              >
                View All Products
              </button>
            </div>
          )}

          {/* Load More Indicator */}
          {filteredProducts.length > 0 && (
            <div className="text-center mt-10">
              <p className="text-sm text-gray-400 mb-4">
                Showing {filteredProducts.length} of {filteredProducts.length} products
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-gray-400 bg-white px-4 py-2 rounded-full border border-saffron-100">
                🕉️ All items are blessed and energized before shipping
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Testimonials */}
      <section className="bg-white py-12 border-t border-saffron-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-center text-gray-900 mb-2">
            हाम्रा भक्तहरू के भनुहुन्छ ?
          </h2>
          <p className="text-center text-gray-500 text-sm mb-8">
            Trusted by thousands of happy customers across Nepal
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Ramesh Sharma",
                location: "Kathmandu",
                text: "उत्कृष्ट गुणस्तरका पूजाका सामानहरू! मैले अर्डर गरेको पित्तलको दियो सेट सुन्दर छ र राम्रोसँग प्याकेज गरिएको छ। फेरि पनि अर्डर गर्नेछु।",
                rating: 5,
                avatar: "🙏",
              },
              {
                name: "Sita Devi",
                location: "Pokhara",
                text: "Best online store for puja samagri in Nepal. The rudraksha mala is genuine and the prices are very reasonable.",
                rating: 5,
                avatar: "🙏",
              },
              {
                name: "Hari Prasad",
                location: "Biratnagar",
                text: "Fast delivery and authentic products. मैले दशैं पूजाको लागि अर्डर गरेको थिएँ र सबै कुरा उत्तम थियो। Highly recommended!",
                rating: 4,
                avatar: "🙏",
              },
            ].map((review, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-saffron-50/50 to-white p-6 rounded-2xl border border-saffron-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <span
                      key={j}
                      className={`text-sm ${j < review.rating ? "text-gold-400" : "text-gray-300"}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{review.avatar}</span>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <SignInModal
        open={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <UserProvider>
        <AppContent />
      </UserProvider>
    </CartProvider>
  );
}
