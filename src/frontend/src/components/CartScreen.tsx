import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Bookmark,
  Camera,
  Eye,
  GitCompare,
  Mic,
  Minus,
  Plus,
  Search,
  Share2,
  Star,
  Trash2,
} from "lucide-react";
import { useState } from "react";

interface CartItem {
  id: number;
  title: string;
  info: string;
  price: number;
  originalPrice: number;
  discount: number;
  inStock: boolean;
  offer: string;
  quantity: number;
  checked: boolean;
}

interface RecommendationItem {
  id: number;
  title: string;
  rating: number;
  reviews: number;
  price: number;
}

const INITIAL_CART: CartItem[] = [
  {
    id: 1,
    title: "Rooh Rose Incense Sticks",
    info: "40 sticks • Organic • Pack of 1",
    price: 135,
    originalPrice: 150,
    discount: 10,
    inStock: true,
    offer: "5% off with coupon SAVE5",
    quantity: 2,
    checked: true,
  },
  {
    id: 2,
    title: "Sandalwood Dhoop Sticks",
    info: "20 sticks • Charcoal-free • Pack of 2",
    price: 185,
    originalPrice: 210,
    discount: 12,
    inStock: true,
    offer: "Buy 2 Get 1 Free on select items",
    quantity: 1,
    checked: true,
  },
  {
    id: 3,
    title: "Jasmine Pooja Kit",
    info: "Complete kit • For daily puja",
    price: 299,
    originalPrice: 350,
    discount: 15,
    inStock: false,
    offer: "Extra 10% off on prepaid orders",
    quantity: 1,
    checked: false,
  },
];

const RECOMMENDATIONS: RecommendationItem[] = [
  { id: 1, title: "Camphor Tablets", rating: 4.8, reviews: 234, price: 89 },
  { id: 2, title: "Havan Samagri Mix", rating: 4.6, reviews: 187, price: 149 },
  { id: 3, title: "Mogra Attar", rating: 4.9, reviews: 312, price: 199 },
  { id: 4, title: "Brass Diya Set", rating: 4.7, reviews: 156, price: 249 },
  { id: 5, title: "Sacred Ash Dhoop", rating: 4.5, reviews: 98, price: 120 },
];

export default function CartScreen({ onClose }: { onClose: () => void }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);

  const checkedItems = cartItems.filter((i) => i.checked);
  const subtotal = checkedItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0,
  );

  const toggleCheck = (id: number) =>
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)),
    );

  const deselectAll = () =>
    setCartItems((prev) => prev.map((i) => ({ ...i, checked: false })));

  const updateQty = (id: number, delta: number) =>
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i,
      ),
    );

  const deleteItem = (id: number) =>
    setCartItems((prev) => prev.filter((i) => i.id !== id));

  const allChecked = cartItems.length > 0 && cartItems.every((i) => i.checked);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F7F8FA] overflow-y-auto"
      data-ocid="cart.page"
    >
      {/* ── Header ── */}
      <div className="sticky top-0 z-10 bg-[#F7F8FA] pt-3 pb-2 px-4">
        <div className="flex items-center gap-3 mb-3">
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            data-ocid="cart.close_button"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">My Cart</h1>
          <span className="text-sm text-gray-400 font-normal">
            ({cartItems.length} items)
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex items-center bg-white rounded-full px-4 py-2.5 shadow-sm border border-gray-100">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 mx-3 text-sm bg-transparent outline-none text-gray-600 placeholder-gray-400"
            data-ocid="cart.search_input"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600"
              data-ocid="cart.toggle"
            >
              <Camera size={16} />
            </button>
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600"
              data-ocid="cart.secondary_button"
            >
              <Mic size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 pb-8 space-y-3">
        {/* ── Cart Summary ── */}
        <div
          className="bg-white rounded-2xl shadow-sm p-4"
          data-ocid="cart.card"
        >
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="font-bold text-gray-900 text-base">
                Subtotal
              </span>
              <span className="text-gray-400 text-xs ml-1.5">
                ({checkedItems.length} item
                {checkedItems.length !== 1 ? "s" : ""})
              </span>
            </div>
            <span className="font-bold text-gray-900 text-lg">₹{subtotal}</span>
          </div>

          <button
            type="button"
            className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-gray-900 font-bold py-3.5 rounded-xl text-sm transition-colors"
            data-ocid="cart.primary_button"
          >
            Proceed to checkout
          </button>

          <p className="text-center text-xs text-gray-400 mt-2">
            EMI from ₹{Math.round(subtotal / 3)}/mo • Inclusive of all taxes
          </p>
        </div>

        <Separator className="opacity-0" />

        {/* ── Deselect All ── */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={allChecked}
              onCheckedChange={(v) =>
                setCartItems((prev) =>
                  prev.map((i) => ({ ...i, checked: Boolean(v) })),
                )
              }
              className="rounded-md"
              data-ocid="cart.checkbox"
            />
            <span className="text-sm text-gray-600 font-medium">
              Select all
            </span>
          </div>
          <button
            type="button"
            onClick={deselectAll}
            className="text-sm text-[#D9774C] hover:text-[#8F2C1B] font-medium transition-colors"
            data-ocid="cart.secondary_button"
          >
            Deselect all items
          </button>
        </div>

        {/* ── Cart Items ── */}
        {cartItems.map((item, idx) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-4"
            data-ocid={`cart.item.${idx + 1}`}
          >
            <div className="flex gap-3">
              <div className="pt-0.5">
                <Checkbox
                  checked={item.checked}
                  onCheckedChange={() => toggleCheck(item.id)}
                  className="rounded-md"
                  data-ocid={`cart.checkbox.${idx + 1}`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 text-sm leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 mt-0.5 mb-1.5">
                  {item.info}
                </p>

                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-bold text-gray-900 text-base">
                    ₹{item.price}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    ₹{item.originalPrice}
                  </span>
                  <span className="text-xs text-green-600 font-semibold bg-green-50 px-1.5 py-0.5 rounded-full">
                    {item.discount}% off
                  </span>
                </div>

                <p
                  className={`text-xs font-medium mb-0.5 ${
                    item.inStock ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {item.inStock ? "In Stock" : "Currently unavailable"}
                </p>
                <p className="text-xs text-orange-500 font-medium">
                  {item.offer}
                </p>
              </div>
            </div>

            {/* Card Bottom */}
            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
              {/* Qty Selector */}
              <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                <button
                  type="button"
                  onClick={() => updateQty(item.id, -1)}
                  className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 transition-colors"
                  data-ocid={`cart.secondary_button.${idx + 1}`}
                >
                  <Minus size={12} />
                </button>
                <span className="px-3 text-sm font-bold text-gray-800">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQty(item.id, 1)}
                  className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 transition-colors"
                  data-ocid={`cart.primary_button.${idx + 1}`}
                >
                  <Plus size={12} />
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  className="flex items-center gap-1 border border-gray-200 rounded-full px-2.5 py-1 text-xs text-gray-600 hover:border-red-300 hover:text-red-500 whitespace-nowrap transition-colors shrink-0"
                  data-ocid={`cart.delete_button.${idx + 1}`}
                >
                  <Trash2 size={10} />
                  Delete
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1 border border-gray-200 rounded-full px-2.5 py-1 text-xs text-gray-600 hover:border-gray-400 whitespace-nowrap transition-colors shrink-0"
                  data-ocid={`cart.save_button.${idx + 1}`}
                >
                  <Bookmark size={10} />
                  Save
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1 border border-gray-200 rounded-full px-2.5 py-1 text-xs text-gray-600 hover:border-gray-400 whitespace-nowrap transition-colors shrink-0"
                  data-ocid={`cart.toggle.${idx + 1}`}
                >
                  <Share2 size={10} />
                  Share
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1 border border-gray-200 rounded-full px-2.5 py-1 text-xs text-gray-600 hover:border-gray-400 whitespace-nowrap transition-colors shrink-0"
                  data-ocid={`cart.button.${idx + 1}`}
                >
                  <GitCompare size={10} />
                  Compare
                </button>
                <button
                  type="button"
                  className="flex items-center gap-1 border border-gray-200 rounded-full px-2.5 py-1 text-xs text-gray-600 hover:border-gray-400 whitespace-nowrap transition-colors shrink-0"
                  data-ocid={`cart.view_button.${idx + 1}`}
                >
                  <Eye size={10} />
                  View
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* ── Recommendations ── */}
        <div className="pt-2" data-ocid="cart.section">
          <h2 className="font-bold text-gray-900 text-base mb-0.5">
            Products related to items in your cart
          </h2>
          <p className="text-xs text-gray-400 mb-3">Based on your cart items</p>

          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {RECOMMENDATIONS.map((rec, idx) => (
              <div
                key={rec.id}
                className="bg-white rounded-xl shadow-sm p-3 shrink-0 w-36"
                data-ocid={`cart.rec.item.${idx + 1}`}
              >
                {/* Image placeholder */}
                <div className="w-full h-24 bg-gray-100 rounded-xl mb-2 flex items-center justify-center">
                  <span className="text-2xl opacity-30">🕯️</span>
                </div>

                <p className="text-xs font-bold text-gray-800 leading-snug line-clamp-2 mb-1">
                  {rec.title}
                </p>

                <div className="flex items-center gap-0.5 mb-1">
                  {"12345".split("").map((star, s) => (
                    <Star
                      key={star}
                      size={10}
                      className={
                        s < Math.round(rec.rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-200 fill-gray-200"
                      }
                    />
                  ))}
                  <span className="text-[10px] text-gray-400 ml-1">
                    {rec.rating}
                  </span>
                </div>

                <p className="text-xs font-bold text-gray-900 mb-2">
                  ₹{rec.price}
                </p>

                <button
                  type="button"
                  className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-gray-900 text-xs font-bold py-1.5 rounded-full transition-colors"
                  data-ocid={`cart.add_button.${idx + 1}`}
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
