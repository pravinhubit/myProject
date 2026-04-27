import { useMemo, useState } from "react";
import {
  X,
  ShieldCheck,
  Package,
  BarChart3,
  Plus,
  Trash2,
  LogOut,
} from "lucide-react";
import { useUser } from "../context/UserContext";

function parsePrice(value) {
  if (typeof value === "number") return value;
  const parsed = parseFloat(String(value).replace(/[^\d.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export default function AdminPortal({ products, setProducts, onClose }) {
  const { user, logout } = useUser();
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "essentials",
    stock: "",
    image: "",
    description: "",
  });

  const totalProducts = products.length;
  const totalInventoryValue = useMemo(
    () =>
      products.reduce(
        (sum, item) => sum + parsePrice(item.price) * (Number(item.stock) || 0),
        0
      ),
    [products]
  );

  const categories = useMemo(() => {
    const map = {};
    products.forEach((product) => {
      map[product.category] = (map[product.category] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const handleAddProduct = (event) => {
    event.preventDefault();

    if (!newProduct.name.trim() || !newProduct.price) {
      return;
    }

    const nextId = products.reduce((max, item) => Math.max(max, item.id || 0), 0) + 1;
    setProducts([
      ...products,
      {
        id: nextId,
        name: newProduct.name.trim(),
        price: Number(newProduct.price),
        category: newProduct.category,
        stock: Number(newProduct.stock) || 0,
        image: newProduct.image || "/images/products/abir.jpg",
        description: newProduct.description || "Admin added product.",
        rating: 4.5,
        reviews: 0,
      },
    ]);

    setNewProduct({
      name: "",
      price: "",
      category: "essentials",
      stock: "",
      image: "",
      description: "",
    });
  };

  const handleDelete = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const handleStockUpdate = (id, value) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? { ...product, stock: Number(value) >= 0 ? Number(value) : 0 }
          : product
      )
    );
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/40 p-4 sm:p-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-white shadow-2xl ring-1 ring-slate-200">
        <div className="flex flex-col gap-3 border-b border-saffron-100 bg-gradient-to-r from-maroon-800 to-maroon-600 px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-saffron-200">
              <ShieldCheck className="h-5 w-5" />
              Admin Portal
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">
              Welcome back, {user?.displayName || user?.email || "Admin"}
            </h1>
            <p className="mt-1 text-sm text-saffron-200">
              Manage inventory, review product counts, and keep the shop updated.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
            <button
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          <div className="rounded-3xl border border-saffron-100 bg-saffron-50/80 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-saffron-600">Products</p>
            <p className="mt-3 text-3xl font-semibold text-maroon-800">{totalProducts}</p>
            <p className="mt-2 text-sm text-slate-600">Active catalog items</p>
          </div>
          <div className="rounded-3xl border border-saffron-100 bg-saffron-50/80 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-saffron-600">Inventory value</p>
            <p className="mt-3 text-3xl font-semibold text-maroon-800">Rs. {totalInventoryValue.toLocaleString()}</p>
            <p className="mt-2 text-sm text-slate-600">Estimated product stock value</p>
          </div>
          <div className="rounded-3xl border border-saffron-100 bg-saffron-50/80 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-saffron-600">Top category</p>
            <p className="mt-3 text-3xl font-semibold text-maroon-800">{categories[0]?.[0] || "-"}</p>
            <p className="mt-2 text-sm text-slate-600">{categories[0]?.[1] || 0} items</p>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="rounded-3xl border border-saffron-100 bg-saffron-50/80 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Inventory manager</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Update stock, remove outdated products, or add a new item to the shop.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-saffron-700 shadow-sm">
                <Package className="h-4 w-4" />
                {categories.length} categories
              </span>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full divide-y divide-saffron-200 text-left text-sm text-slate-700">
                <thead className="bg-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-slate-900">Product</th>
                    <th className="px-4 py-3 font-semibold text-slate-900">Price</th>
                    <th className="px-4 py-3 font-semibold text-slate-900">Stock</th>
                    <th className="px-4 py-3 font-semibold text-slate-900">Category</th>
                    <th className="px-4 py-3 font-semibold text-slate-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-saffron-100 bg-saffron-50">
                  {products.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium text-slate-900">{item.name}</p>
                            <p className="text-xs text-slate-500">#{item.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-800">Rs. {item.price}</td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min="0"
                          value={item.stock}
                          onChange={(e) => handleStockUpdate(item.id, e.target.value)}
                          className="w-20 rounded-full border border-saffron-200 bg-white px-3 py-1 text-sm text-slate-800 outline-none"
                        />
                      </td>
                      <td className="px-4 py-3 text-slate-700 capitalize">{item.category}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-saffron-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Add new product</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Create a listing for the shop. This demo stores data locally in the browser session.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-saffron-100 px-3 py-2 text-xs font-semibold text-saffron-700">
                  <Plus className="h-4 w-4" />
                  New item
                </div>
              </div>

              <form className="mt-6 space-y-4" onSubmit={handleAddProduct}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Name
                    <input
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      className="mt-2 w-full rounded-3xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-sm outline-none focus:border-maroon-500"
                      placeholder="Product name"
                      required
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Price
                    <input
                      type="number"
                      min="0"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                      className="mt-2 w-full rounded-3xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-sm outline-none focus:border-maroon-500"
                      placeholder="Rs. 100"
                      required
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Category
                    <select
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                      className="mt-2 w-full rounded-3xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-sm outline-none focus:border-maroon-500"
                    >
                      <option value="essentials">essentials</option>
                      <option value="incense">incense</option>
                      <option value="offerings">offerings</option>
                      <option value="decorations">decorations</option>
                      <option value="accessories">accessories</option>
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Stock
                    <input
                      type="number"
                      min="0"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                      className="mt-2 w-full rounded-3xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-sm outline-none focus:border-maroon-500"
                      placeholder="0"
                    />
                  </label>
                </div>

                <label className="block text-sm font-medium text-slate-700">
                  Image URL
                  <input
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    className="mt-2 w-full rounded-3xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-sm outline-none focus:border-maroon-500"
                    placeholder="/images/products/example.jpg"
                  />
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Description
                  <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    rows="3"
                    className="mt-2 w-full rounded-3xl border border-saffron-200 bg-saffron-50 px-4 py-3 text-sm outline-none focus:border-maroon-500"
                    placeholder="Short product description"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-maroon-800"
                >
                  <Plus className="h-4 w-4" />
                  Add Product
                </button>
              </form>
            </div>

            <div className="rounded-3xl border border-saffron-100 bg-saffron-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">Quick stats</h3>
              <div className="mt-4 space-y-4">
                {categories.map(([category, count]) => (
                  <div key={category} className="flex items-center justify-between rounded-3xl bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
                    <span className="capitalize">{category}</span>
                    <span className="font-semibold text-maroon-700">{count}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-3xl bg-white p-4">
                <div className="flex items-center gap-3 text-slate-700">
                  <BarChart3 className="h-5 w-5 text-maroon-600" />
                  <span className="font-medium">Inventory value</span>
                </div>
                <p className="mt-3 text-3xl font-semibold text-maroon-800">Rs. {totalInventoryValue.toLocaleString()}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-saffron-600">Current stock worth</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
