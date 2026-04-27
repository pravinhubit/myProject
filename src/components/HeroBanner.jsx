import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroBanner({ onShopNow }) {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.jpg"
          alt="Puja Setup"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-900/90 via-maroon-800/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-gold-400/20 border border-gold-400/30 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="w-4 h-4 text-gold-300" />
            <span className="text-gold-200 text-sm font-medium">
              Festival Season Special - Up to 30% Off
            </span>
          </div>

          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            पवित्र पूजाका सामानहरू
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-saffron-300">
              दैवी आशीर्वादको लागि
            </span>
          </h2>

          <p className="text-saffron-100/80 text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
            तपाईंको घरमै शुद्ध पूजा सामग्री,धूपबत्ती र धार्मिक वस्तुहरू उपलब्ध छन्।
            आजै आफ्नो श्रद्धा र भक्ति बढाउनुहोस्।
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={onShopNow}
              className="group flex items-center gap-2 bg-gradient-to-r from-saffron-500 to-saffron-600 text-white px-8 py-3.5 rounded-full font-semibold text-lg hover:from-saffron-600 hover:to-saffron-700 transition-all shadow-xl hover:shadow-2xl active:scale-95"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3.5 rounded-full font-semibold text-lg hover:bg-white/20 transition-all">
              🕉️ View Collections
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
            <div>
              <div className="text-2xl font-bold text-gold-300">500+</div>
              <div className="text-sm text-saffron-200/60">Products</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gold-300">10K+</div>
              <div className="text-sm text-saffron-200/60">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gold-300">4.8★</div>
              <div className="text-sm text-saffron-200/60">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
