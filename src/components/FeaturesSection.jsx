import { Truck, Shield, Clock, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "On orders above Rs. 999",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Shield,
    title: "100% Authentic",
    description: "Genuine puja items guaranteed",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Clock,
    title: "Same Day Dispatch",
    description: "Order before 2 PM",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Always here to help",
    color: "from-saffron-500 to-saffron-600",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-8 bg-white border-b border-saffron-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feat, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-saffron-50/50 to-white border border-saffron-100/50 hover:shadow-md transition-shadow"
            >
              <div className={`bg-gradient-to-br ${feat.color} p-2.5 rounded-xl shadow-md`}>
                <feat.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-gray-900">{feat.title}</h4>
                <p className="text-xs text-gray-500">{feat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
