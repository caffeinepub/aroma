import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Facebook,
  Globe,
  Heart,
  Instagram,
  Leaf,
  Medal,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Twitter,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import CartScreen from "./components/CartScreen";
import { LanguageSelectionPopup } from "./components/LanguageSelectionPopup";
import ProfileScreen from "./components/ProfileScreen";
import { SmartSearch } from "./components/SmartSearch";
import { useGetBestsellers } from "./hooks/useQueries";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Product {
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  rating: number;
  price: number;
}

// ─── Fallback bestsellers for initial load ────────────────────────────────────
const FALLBACK_BESTSELLERS: Product[] = [
  {
    name: "Brass Deepam Set",
    description: "Traditional five-wick brass diya with ornate stand",
    imageUrl: "/assets/generated/collection-brass.dim_600x600.jpg",
    category: "Brass Essentials",
    rating: 4.9,
    price: 1299,
  },
  {
    name: "Sandalwood Agarbatti",
    description: "Pure sandalwood incense sticks, 100 sticks per box",
    imageUrl: "/assets/generated/collection-incense.dim_600x600.jpg",
    category: "Sacred Incense",
    rating: 4.8,
    price: 349,
  },
  {
    name: "Clay Terracotta Diyas",
    description: "Handcrafted terracotta diyas, set of 12",
    imageUrl: "/assets/generated/collection-diyas.dim_600x600.jpg",
    category: "Diyas & Lamps",
    rating: 4.7,
    price: 499,
  },
  {
    name: "Devotion Gift Box",
    description: "Curated puja essentials in an elegant wooden box",
    imageUrl: "/assets/generated/collection-giftbox.dim_600x600.jpg",
    category: "Gift Boxes",
    rating: 4.9,
    price: 2199,
  },
];

const COLLECTIONS = [
  {
    name: "Diyas & Lamps",
    image: "/assets/generated/collection-diyas.dim_600x600.jpg",
  },
  {
    name: "Brass Puja Essentials",
    image: "/assets/generated/collection-brass.dim_600x600.jpg",
  },
  {
    name: "Sacred Incense",
    image: "/assets/generated/collection-incense.dim_600x600.jpg",
  },
  {
    name: "Gift Boxes",
    image: "/assets/generated/collection-giftbox.dim_600x600.jpg",
  },
];

const NAV_LINKS = [
  "Collections",
  "New Arrivals",
  "Best Sellers",
  "Puja Guide",
  "Gifting",
  "About",
];

const RELATED_PRODUCTS = [
  {
    name: "Jasmine Incense Sticks",
    image: "/assets/generated/incense-related-jasmine.dim_400x400.jpg",
    price: 135,
    originalPrice: 150,
    discount: 10,
    rating: 4.9,
    reviews: 28,
    hot: true,
  },
  {
    name: "Incense Stick Sleeve",
    image: "/assets/generated/incense-related-sleeve.dim_400x400.jpg",
    price: 765,
    originalPrice: 900,
    discount: 15,
    rating: 5.0,
    reviews: 14,
    hot: false,
  },
  {
    name: "Mysore Sandalwood Incense",
    image: "/assets/generated/incense-related-sandalwood.dim_400x400.jpg",
    price: 135,
    originalPrice: 150,
    discount: 10,
    rating: 4.9,
    reviews: 41,
    hot: true,
  },
  {
    name: "Rooh Rose Dhoop Sticks",
    image: "/assets/generated/incense-related-dhoop.dim_400x400.jpg",
    price: 149,
    originalPrice: 165,
    discount: 10,
    rating: 5.0,
    reviews: 22,
    hot: false,
  },
];

const PRODUCT_THUMBNAILS = [
  "/assets/generated/incense-rooh-rose-main.dim_800x800.jpg",
  "/assets/generated/incense-thumb-lifestyle.dim_200x200.jpg",
  "/assets/generated/incense-thumb-packaging.dim_200x200.jpg",
  "/assets/generated/collection-incense.dim_600x600.jpg",
];

// ─── Star Rating ──────────────────────────────────────────────────────────────
function StarRating({ rating, size = 11 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating)
              ? "fill-[#D9774C] text-[#D9774C]"
              : "text-[#D8A790]"
          }
        />
      ))}
    </div>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({
  product,
  index,
  onClick,
}: {
  product: Product;
  index: number;
  onClick?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="group cursor-pointer"
      data-ocid={`bestsellers.item.${index + 1}`}
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-2xl mb-4 aspect-square bg-[#F5C2AB]/20 shadow-warm transition-shadow duration-400 group-hover:shadow-warm-hover">
        <img
          src={
            product.imageUrl ||
            "/assets/generated/collection-brass.dim_600x600.jpg"
          }
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
        />
        <div className="absolute inset-0 overlay-candlelit-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <button
          type="button"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#D9774C]/95 backdrop-blur-sm text-white text-xs font-medium px-5 py-2 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap tracking-wider"
          data-ocid={`bestsellers.primary_button.${index + 1}`}
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Add to Cart
        </button>
      </div>

      <p
        className="text-[10px] text-[#D9774C] font-medium uppercase tracking-[0.2em] mb-1.5"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {product.category}
      </p>
      <h3
        className="text-[#3B1A0F] font-semibold text-xl mb-2 leading-snug"
        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
      >
        {product.name}
      </h3>
      <StarRating rating={product.rating} />
      <p
        className="text-[#8F2C1B] mt-2 text-base"
        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}
      >
        ₹{product.price.toLocaleString("en-IN")}
      </p>
    </motion.div>
  );
}

// ─── Product Card Skeleton ────────────────────────────────────────────────────
function ProductCardSkeleton() {
  return (
    <div>
      <Skeleton className="w-full aspect-square rounded-2xl mb-4 bg-[#F5C2AB]/40" />
      <Skeleton className="h-2.5 w-20 mb-2.5 bg-[#F5C2AB]/40" />
      <Skeleton className="h-5 w-36 mb-2 bg-[#F5C2AB]/40" />
      <Skeleton className="h-3 w-24 mb-2 bg-[#F5C2AB]/40" />
      <Skeleton className="h-4 w-16 bg-[#F5C2AB]/40" />
    </div>
  );
}

// ─── Expandable Section ───────────────────────────────────────────────────────
function ExpandableSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-dashed border-[#D8A790]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left"
        data-ocid={`product.${title.toLowerCase()}.toggle`}
      >
        <span
          className="text-[#3B1A0F] uppercase tracking-[0.15em] font-medium"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }}
        >
          {title}
        </span>
        <span
          className="text-[#8F2C1B] transition-transform duration-200"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          <Plus size={16} />
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p
              className="pb-4 text-[#3B1A0F]/65 leading-relaxed"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.85rem",
                fontWeight: 300,
                lineHeight: 1.8,
              }}
            >
              {children}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Product Detail Page ──────────────────────────────────────────────────────
function ProductDetailPage({ onBack }: { onBack: () => void }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4 }}
      className="bg-[#FBF5F0] min-h-screen pb-24 md:pb-0"
      data-ocid="product.page"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb / Back */}
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-[#8F2C1B] hover:text-[#D9774C] transition-colors mb-8 group"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem" }}
          data-ocid="product.back.button"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Shop
        </button>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* ── Left: Image Gallery ── */}
          <div data-ocid="product.panel">
            {/* Main image */}
            <div className="relative overflow-hidden rounded-2xl aspect-square bg-white shadow-warm mb-4">
              <img
                src={PRODUCT_THUMBNAILS[activeImage]}
                alt="Rooh Rose Incense Sticks"
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              {/* Badges */}
              <span
                className="absolute top-3 left-3 bg-[#8F2C1B] text-white text-[0.6rem] font-bold px-2.5 py-1 rounded uppercase tracking-wider"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                10% OFF
              </span>
              <span
                className="absolute top-3 right-3 bg-[#8F2C1B] text-white text-[0.6rem] font-bold px-2.5 py-1 rounded uppercase tracking-wider"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                🔥 Hot Selling
              </span>
            </div>

            {/* Thumbnail strip */}
            <div className="flex gap-3">
              {PRODUCT_THUMBNAILS.map((thumb, i) => (
                <button
                  key={thumb}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`relative overflow-hidden rounded-xl aspect-square w-20 flex-shrink-0 border-2 transition-all duration-200 ${
                    activeImage === i
                      ? "border-[#8F2C1B] shadow-warm"
                      : "border-transparent hover:border-[#D8A790]"
                  }`}
                  data-ocid={`product.thumbnail.${i + 1}`}
                >
                  <img
                    src={thumb}
                    alt={`View ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── Right: Product Info ── */}
          <div className="flex flex-col" data-ocid="product.section">
            {/* Category label */}
            <p
              className="text-[#D9774C] uppercase tracking-[0.25em] mb-2"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.65rem",
              }}
            >
              Sacred Incense
            </p>

            {/* Product name */}
            <h1
              className="text-[#3B1A0F] leading-tight mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
              }}
            >
              Rooh Rose Incense Sticks
            </h1>

            {/* Rating row */}
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={5} size={14} />
              <span
                className="text-[#8F2C1B] font-medium"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.82rem",
                }}
              >
                5.00 out of 5
              </span>
              <span
                className="text-[#3B1A0F]/40"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.78rem",
                }}
              >
                Based on 37 reviews
              </span>
            </div>

            {/* Short description */}
            <p
              className="text-[#3B1A0F]/60 mb-5 leading-relaxed"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.83rem",
                fontWeight: 300,
                lineHeight: 1.75,
              }}
            >
              40 Handcrafted Sticks · Relieves Stress &amp; Enhances Positivity
              · Perfect for Meditation, Home Fragrance &amp; Rituals · 100%
              Organic · Made From Flowers · Charcoal-Free
            </p>

            {/* Price row */}
            <div className="flex items-center gap-3 mb-1">
              <span
                className="text-[#8F2C1B]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  fontSize: "2rem",
                }}
              >
                ₹135
              </span>
              <span
                className="text-[#3B1A0F]/40 line-through"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.2rem",
                }}
              >
                ₹150
              </span>
              <span
                className="bg-green-100 text-green-700 text-[0.65rem] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                SAVE ₹15
              </span>
            </div>
            <p
              className="text-[#3B1A0F]/40 mb-5 text-xs"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Inclusive of all taxes
            </p>

            <hr className="border-[#D8A790]/40 mb-5" />

            {/* Quantity */}
            <div className="flex items-center gap-5 mb-5">
              <span
                className="text-[#3B1A0F] uppercase tracking-wider"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.72rem",
                  fontWeight: 500,
                }}
              >
                Quantity
              </span>
              <div className="flex items-center border border-[#D8A790] rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#F5C2AB]/30 transition-colors text-[#8F2C1B]"
                  data-ocid="product.quantity.button"
                >
                  <Minus size={13} />
                </button>
                <span
                  className="w-10 h-10 flex items-center justify-center text-[#3B1A0F] font-medium"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.9rem",
                  }}
                  data-ocid="product.quantity.input"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-[#F5C2AB]/30 transition-colors text-[#8F2C1B]"
                  data-ocid="product.quantity.button"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-xl text-white font-semibold tracking-widest uppercase transition-all duration-300 mb-4 ${
                addedToCart ? "bg-green-600" : "bg-[#8F2C1B] hover:bg-[#D9774C]"
              }`}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.8rem",
              }}
              data-ocid="product.add_to_cart.primary_button"
            >
              {addedToCart ? "✓ Added to Cart!" : "Add to Cart"}
            </motion.button>

            {/* Promo chips */}
            <div className="flex flex-wrap gap-2 mb-5">
              <span
                className="bg-[#D8A790]/25 text-[#8F2C1B] text-[0.68rem] px-3 py-1.5 rounded-full"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                🎁 Up to 20% OFF on orders
              </span>
              <span
                className="bg-[#D8A790]/25 text-[#8F2C1B] text-[0.68rem] px-3 py-1.5 rounded-full"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                🎀 Free gifts on orders above ₹500
              </span>
            </div>

            {/* Shipping chips */}
            <div className="flex flex-wrap gap-2">
              <span
                className="border border-[#D8A790] text-[#3B1A0F]/60 text-[0.65rem] px-3 py-1.5 rounded-full flex items-center gap-1.5"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                🚚 Free Shipping above ₹500
              </span>
              <span
                className="border border-[#D8A790] text-[#3B1A0F]/60 text-[0.65rem] px-3 py-1.5 rounded-full flex items-center gap-1.5"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                💵 COD available above ₹700
              </span>
            </div>
          </div>
        </div>

        {/* ── Expandable Sections ── */}
        <div className="max-w-2xl mb-12">
          <ExpandableSection title="Ingredients">
            Rose petals, natural herbs, botanical extracts, natural binders.
            Free from charcoal, chemicals, and synthetic fragrances.
          </ExpandableSection>
          <ExpandableSection title="Description">
            Rooh Rose Incense Sticks are crafted from recycled temple flowers.
            Each stick burns for 30–40 minutes, filling your space with a pure,
            calming rose fragrance. Ideal for meditation, yoga, and daily puja
            rituals.
          </ExpandableSection>
        </div>

        {/* ── Trust Badges ── */}
        <div className="flex flex-wrap items-center justify-center gap-8 py-10 mb-16 border-t border-b border-[#D8A790]/30">
          {[
            {
              icon: <Medal size={22} className="text-[#8F2C1B]" />,
              label: "CSIR Certified",
            },
            {
              icon: <Leaf size={22} className="text-[#8F2C1B]" />,
              label: "Carbon Neutral",
            },
            {
              icon: <Heart size={22} className="text-[#8F2C1B]" />,
              label: "Clean & Safe",
            },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-[#F5C2AB]/30 flex items-center justify-center">
                {icon}
              </div>
              <span
                className="text-[#3B1A0F] uppercase tracking-[0.12em]"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.65rem",
                  fontWeight: 500,
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Related Products ── */}
        <section data-ocid="related.section">
          <h2
            className="text-center text-[#3B1A0F] mb-10"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
            }}
          >
            Related Products
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {RELATED_PRODUCTS.map((rp, i) => (
              <motion.div
                key={rp.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-white rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-hover transition-shadow duration-300"
                data-ocid={`related.item.${i + 1}`}
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={rp.image}
                    alt={rp.name}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className="absolute top-2 left-2 bg-[#8F2C1B] text-white text-[0.55rem] font-bold px-2 py-0.5 rounded uppercase tracking-wider"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {rp.discount}% OFF
                  </span>
                  {rp.hot && (
                    <span
                      className="absolute top-2 right-2 bg-[#D9774C] text-white text-[0.55rem] font-bold px-2 py-0.5 rounded uppercase tracking-wider"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      🔥 Hot
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-3">
                  <h3
                    className="text-[#3B1A0F] mb-2 leading-snug line-clamp-2"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 500,
                      fontSize: "1rem",
                    }}
                  >
                    {rp.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-2">
                    <StarRating rating={rp.rating} size={10} />
                    <span
                      className="text-[#3B1A0F]/45 text-[0.65rem]"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      ({rp.reviews})
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span
                      className="text-[#8F2C1B] font-semibold"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "1.15rem",
                      }}
                    >
                      ₹{rp.price}
                    </span>
                    <span
                      className="text-[#3B1A0F]/35 line-through text-xs"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      ₹{rp.originalPrice}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="w-full py-2 bg-[#8F2C1B] hover:bg-[#D9774C] text-white rounded-lg text-[0.68rem] uppercase tracking-wider font-medium transition-colors"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                    data-ocid={`related.add_to_cart.primary_button.${i + 1}`}
                  >
                    Add To Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* ── Sticky Mobile Bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#D8A790]/40 px-4 py-3 flex items-center justify-between gap-3 md:hidden z-40"
        data-ocid="product.mobile_bar.panel"
      >
        <div>
          <div className="flex items-baseline gap-2">
            <span
              className="text-[#8F2C1B] font-bold"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.3rem",
              }}
            >
              ₹135
            </span>
            <span
              className="text-[#3B1A0F]/40 line-through text-sm"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              ₹150
            </span>
          </div>
          <p
            className="text-green-600 text-[0.62rem] font-medium"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Save ₹15
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-[#D8A790] rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 flex items-center justify-center hover:bg-[#F5C2AB]/30 text-[#8F2C1B]"
              data-ocid="product.mobile_quantity.button"
            >
              <Minus size={11} />
            </button>
            <span
              className="w-8 h-8 flex items-center justify-center text-[#3B1A0F] font-medium text-sm"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-[#F5C2AB]/30 text-[#8F2C1B]"
              data-ocid="product.mobile_quantity.button"
            >
              <Plus size={11} />
            </button>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="bg-[#8F2C1B] hover:bg-[#D9774C] text-white px-5 py-2 rounded-lg text-xs uppercase tracking-widest font-semibold transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
            data-ocid="product.mobile_add_to_cart.primary_button"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function AppHeader({
  cartCount,
  mobileMenuOpen,
  setMobileMenuOpen,
  searchOpen,
  setSearchOpen,
  onCartClick,
  onProfileClick,
  onChangeLanguage,
}: {
  cartCount: number;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  onCartClick: () => void;
  onProfileClick: () => void;
  onChangeLanguage: () => void;
}) {
  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FBF5F0]/96 backdrop-blur-md border-b border-[#D8A790]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div
              className="flex items-center gap-2.5 cursor-pointer"
              data-ocid="nav.link"
            >
              <img
                src="/assets/generated/aroma-logo-transparent.dim_300x300.png"
                alt="AROMA"
                className="h-10 w-10 object-contain"
              />
              <div>
                <p
                  className="font-bold text-[#3B1A0F] leading-none tracking-[0.18em]"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                  }}
                >
                  AROMA
                </p>
                <p
                  className="text-[#D9774C] leading-none mt-0.5"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.52rem",
                    letterSpacing: "0.24em",
                    fontWeight: 400,
                  }}
                >
                  THE SACRED MADE BEAUTIFUL
                </p>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href="/"
                  className="text-[#3B1A0F]/70 hover:text-[#D9774C] transition-colors"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.78rem",
                    letterSpacing: "0.06em",
                  }}
                  data-ocid="nav.link"
                >
                  {link}
                </a>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="p-2.5 hover:text-[#D9774C] transition-colors"
                data-ocid="nav.search_input"
                onClick={() => setSearchOpen(true)}
              >
                <Search size={17} />
              </button>
              <button
                type="button"
                className="p-2.5 hover:text-[#D9774C] transition-colors"
                data-ocid="nav.button"
                onClick={onProfileClick}
              >
                <User size={17} />
              </button>
              <button
                type="button"
                className="relative p-2.5 hover:text-[#D9774C] transition-colors"
                onClick={onCartClick}
                data-ocid="nav.primary_button"
              >
                <ShoppingBag size={17} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#D9774C] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                className="p-2.5 hover:text-[#D9774C] transition-colors"
                onClick={onChangeLanguage}
                title="Change Language"
                data-ocid="nav.toggle"
              >
                <Globe size={17} />
              </button>
              <button
                type="button"
                className="lg:hidden p-2.5"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-ocid="nav.toggle"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-[#FBF5F0] border-t border-[#D8A790]/30"
            >
              <div className="px-6 py-5 flex flex-col gap-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link}
                    href="/"
                    className="text-[#3B1A0F]/80 hover:text-[#D9774C] transition-colors"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.2rem",
                      fontWeight: 500,
                    }}
                  >
                    {link}
                  </a>
                ))}
                <button
                  type="button"
                  className="flex items-center gap-2 text-[#D9774C] hover:text-[#8F2C1B] transition-colors"
                  onClick={onChangeLanguage}
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.9rem",
                  }}
                  data-ocid="nav.link"
                >
                  <Globe size={16} />
                  Change Language
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <SmartSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function AppFooter() {
  return (
    <footer className="bg-[#3B1A0F] text-[#D8A790] pt-20 pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <img
                src="/assets/generated/aroma-logo-transparent.dim_300x300.png"
                alt="AROMA"
                className="h-8 w-8 object-contain brightness-150"
              />
              <span
                className="text-white tracking-[0.16em]"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  fontSize: "1.25rem",
                }}
              >
                AROMA
              </span>
            </div>
            <p
              className="text-[#D8A790]/60 mb-6 leading-relaxed"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                fontWeight: 300,
                lineHeight: 1.85,
              }}
            >
              The sacred made beautiful. Thoughtfully crafted puja essentials
              for the modern devotee.
            </p>
            <div className="flex gap-4">
              <a
                href="/"
                className="hover:text-[#D9774C] transition-colors"
                data-ocid="footer.link"
              >
                <Instagram size={17} />
              </a>
              <a
                href="/"
                className="hover:text-[#D9774C] transition-colors"
                data-ocid="footer.link"
              >
                <Facebook size={17} />
              </a>
              <a
                href="/"
                className="hover:text-[#D9774C] transition-colors"
                data-ocid="footer.link"
              >
                <Twitter size={17} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4
              className="text-white mb-5 uppercase tracking-wider"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                fontWeight: 500,
              }}
            >
              Shop
            </h4>
            <ul className="space-y-3">
              {[
                "Diyas & Lamps",
                "Brass Essentials",
                "Sacred Incense",
                "Gift Boxes",
                "New Arrivals",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="hover:text-[#D9774C] transition-colors"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 300,
                    }}
                    data-ocid="footer.link"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4
              className="text-white mb-5 uppercase tracking-wider"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                fontWeight: 500,
              }}
            >
              Help
            </h4>
            <ul className="space-y-3">
              {[
                "Track Order",
                "Returns & Exchange",
                "Shipping Policy",
                "FAQ",
                "Contact Us",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="hover:text-[#D9774C] transition-colors"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 300,
                    }}
                    data-ocid="footer.link"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4
              className="text-white mb-5 uppercase tracking-wider"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                fontWeight: 500,
              }}
            >
              About
            </h4>
            <ul className="space-y-3">
              {[
                "Our Story",
                "Puja Guide",
                "Artisan Crafts",
                "Sustainability",
                "Press",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="hover:text-[#D9774C] transition-colors"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 300,
                    }}
                    data-ocid="footer.link"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-[#D8A790]/40"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.68rem",
              fontWeight: 300,
            }}
          >
            © {new Date().getFullYear()} AROMA. The sacred made beautiful.
          </p>
          <p
            className="text-[#D8A790]/35"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.68rem",
              fontWeight: 300,
            }}
          >
            Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              className="hover:text-[#D9774C] transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartCount] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showLanguage, setShowLanguage] = useState(
    () => !localStorage.getItem("aroma_language"),
  );
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const { data: bestsellers, isLoading: bestsellersLoading } =
    useGetBestsellers();
  const displayBestsellers =
    bestsellers && bestsellers.length > 0 ? bestsellers : FALLBACK_BESTSELLERS;

  return (
    <div className="min-h-screen bg-[#FBF5F0] text-[#3B1A0F]">
      {/* ── Announcement Bar ── */}
      <div
        className="bg-[#8F2C1B] text-white text-center py-2 px-4 tracking-wide"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.7rem",
          letterSpacing: "0.08em",
        }}
        data-ocid="announcement.section"
      >
        ✦ Free shipping on orders above ₹999 &nbsp;|&nbsp; Use code{" "}
        <strong>SACRED10</strong> for 10% off your first order ✦
      </div>

      <AppHeader
        cartCount={cartCount}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        onProfileClick={() => setShowProfile(true)}
        onChangeLanguage={() => {
          localStorage.removeItem("aroma_language");
          setShowLanguage(true);
        }}
        onCartClick={() => setShowCart(true)}
      />

      <AnimatePresence mode="wait">
        {selectedProduct === "incense" ? (
          <ProductDetailPage
            key="product-detail"
            onBack={() => setSelectedProduct(null)}
          />
        ) : (
          <motion.div
            key="homepage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <main>
              {/* ── Hero ── */}
              <section
                className="relative w-full overflow-hidden"
                style={{ minHeight: "88vh" }}
                data-ocid="hero.section"
              >
                <img
                  src="/assets/generated/aroma-hero.dim_1400x800.jpg"
                  alt="AROMA Hero"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(59,26,15,0.55) 0%, rgba(90,32,12,0.35) 40%, rgba(59,26,15,0.78) 100%)",
                  }}
                />

                <div className="relative flex flex-col items-center justify-center min-h-[88vh] text-center px-6 py-24">
                  <motion.p
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-[#F5C2AB]/80 uppercase mb-8"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.65rem",
                      letterSpacing: "0.38em",
                    }}
                  >
                    Sacred &nbsp;·&nbsp; Devotional &nbsp;·&nbsp; Beautiful
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-white uppercase leading-none mb-10"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 500,
                      letterSpacing: "0.12em",
                      fontSize: "clamp(3rem, 8vw, 5.5rem)",
                      textShadow: "0 2px 24px rgba(143,44,27,0.3)",
                    }}
                  >
                    The Sacred
                    <br />
                    Made Beautiful
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                    className="mb-12 max-w-2xl"
                  >
                    <div className="flex items-center justify-center gap-4 mb-6">
                      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D8A790]/50" />
                      <span
                        className="text-[#D9774C]"
                        style={{ fontSize: "0.6rem", letterSpacing: "0.3em" }}
                      >
                        ✦
                      </span>
                      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D8A790]/50" />
                    </div>
                    <blockquote
                      className="text-[#F5C2AB] leading-relaxed"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontStyle: "italic",
                        fontWeight: 300,
                        fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
                        lineHeight: 1.6,
                        textShadow: "0 1px 12px rgba(59,26,15,0.4)",
                      }}
                    >
                      &ldquo;Devotion has never needed beauty to be —<br />
                      but beauty makes devotion easier to return to.&rdquo;
                    </blockquote>
                  </motion.div>

                  <motion.button
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-[#D9774C] hover:bg-[#8F2C1B] text-white rounded-full transition-colors duration-300 flex items-center gap-2.5"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.78rem",
                      letterSpacing: "0.12em",
                      padding: "0.85rem 2.2rem",
                    }}
                    data-ocid="hero.primary_button"
                  >
                    Explore Collections <ChevronRight size={15} />
                  </motion.button>
                </div>
              </section>

              {/* ── Featured Collections ── */}
              <section
                className="py-28 px-4 sm:px-6"
                data-ocid="collections.section"
              >
                <div className="max-w-7xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                  >
                    <p
                      className="text-[#D9774C] uppercase mb-4"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.65rem",
                        letterSpacing: "0.3em",
                      }}
                    >
                      Curated for You
                    </p>
                    <h2
                      className="text-[#3B1A0F]"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 500,
                        fontSize: "clamp(2rem, 4vw, 2.75rem)",
                      }}
                    >
                      Featured Collections
                    </h2>
                  </motion.div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                    {COLLECTIONS.map((col, i) => (
                      <motion.div
                        key={col.name}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="group cursor-pointer"
                        data-ocid={`collections.item.${i + 1}`}
                      >
                        <div className="relative overflow-hidden rounded-2xl aspect-square mb-3.5 shadow-warm transition-shadow duration-400 group-hover:shadow-warm-hover">
                          <img
                            src={col.image}
                            alt={col.name}
                            className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-107"
                          />
                          <div className="absolute inset-0 overlay-candlelit" />
                          <div className="absolute bottom-0 left-0 right-0 p-4 pb-5">
                            <h3
                              className="text-white leading-tight"
                              style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 400,
                                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                              }}
                            >
                              {col.name}
                            </h3>
                          </div>
                        </div>
                        <a
                          href="/"
                          className="text-[#D9774C] font-medium uppercase tracking-wider flex items-center gap-1 hover:gap-2 transition-all"
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: "0.65rem",
                            letterSpacing: "0.18em",
                          }}
                          data-ocid={`collections.link.${i + 1}`}
                        >
                          Shop Now <ArrowRight size={11} />
                        </a>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── Bestsellers ── */}
              <section
                className="py-28 px-4 sm:px-6 bg-white/40"
                data-ocid="bestsellers.section"
              >
                <div className="max-w-7xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                  >
                    <p
                      className="text-[#D9774C] uppercase mb-4"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.65rem",
                        letterSpacing: "0.3em",
                      }}
                    >
                      Most Loved
                    </p>
                    <h2
                      className="text-[#3B1A0F]"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 500,
                        fontSize: "clamp(2rem, 4vw, 2.75rem)",
                      }}
                    >
                      Our Bestsellers
                    </h2>
                  </motion.div>

                  <div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
                    data-ocid="bestsellers.list"
                  >
                    {bestsellersLoading
                      ? ["sk1", "sk2", "sk3", "sk4"].map((skid) => (
                          <div key={skid} data-ocid="bestsellers.loading_state">
                            <ProductCardSkeleton />
                          </div>
                        ))
                      : displayBestsellers
                          .slice(0, 4)
                          .map((product, i) => (
                            <ProductCard
                              key={product.name}
                              product={product}
                              index={i}
                              onClick={
                                i === 1
                                  ? () => setSelectedProduct("incense")
                                  : undefined
                              }
                            />
                          ))}
                  </div>

                  <div className="text-center mt-14">
                    <button
                      type="button"
                      className="border border-[#D9774C] text-[#D9774C] hover:bg-[#D9774C] hover:text-white px-8 py-3 rounded-full transition-all duration-300"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.78rem",
                        letterSpacing: "0.1em",
                      }}
                      data-ocid="bestsellers.secondary_button"
                    >
                      View All Bestsellers
                    </button>
                  </div>
                </div>
              </section>

              {/* ── Brand Story Split Band ── */}
              <section className="py-28 px-4 sm:px-6" data-ocid="story.section">
                <div className="max-w-7xl mx-auto">
                  <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="grid grid-cols-3 gap-3">
                      {COLLECTIONS.slice(0, 3).map((col, i) => (
                        <motion.div
                          key={col.name}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.12 }}
                          className="group cursor-pointer"
                          data-ocid={`story.item.${i + 1}`}
                        >
                          <div className="relative overflow-hidden rounded-xl aspect-square mb-2 shadow-warm group-hover:shadow-warm-hover transition-shadow duration-400">
                            <img
                              src={col.image}
                              alt={col.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div
                              className="absolute inset-0"
                              style={{ background: "rgba(59,26,15,0.18)" }}
                            />
                          </div>
                          <p
                            className="text-[#D9774C] uppercase truncate"
                            style={{
                              fontFamily: "'DM Sans', sans-serif",
                              fontSize: "0.58rem",
                              letterSpacing: "0.14em",
                            }}
                          >
                            {col.name}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.65 }}
                      className="lg:pl-10"
                    >
                      <p
                        className="text-[#D9774C] uppercase mb-5"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.65rem",
                          letterSpacing: "0.3em",
                        }}
                      >
                        Our Journey
                      </p>
                      <h2
                        className="text-[#3B1A0F] mb-8 leading-tight"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontWeight: 400,
                          fontSize: "clamp(2.2rem, 4vw, 3rem)",
                        }}
                      >
                        Discover
                        <br />
                        Our Story
                      </h2>
                      <blockquote
                        className="text-[#8F2C1B] border-l-2 border-[#D9774C] pl-5 mb-7 leading-relaxed"
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontStyle: "italic",
                          fontWeight: 400,
                          fontSize: "1.2rem",
                        }}
                      >
                        &ldquo;Devotion has never needed beauty to be — but
                        beauty makes devotion easier to return to.&rdquo;
                      </blockquote>
                      <p
                        className="text-[#3B1A0F]/65 leading-relaxed mb-10"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.9rem",
                          fontWeight: 300,
                          lineHeight: 1.8,
                        }}
                      >
                        AROMA was born from the belief that the sacred deserves
                        the beautiful. Every product is crafted with reverence —
                        from hand-turned brass to sun-dried terracotta, each
                        piece carries the memory of an ancient ritual made new.
                      </p>
                      <a
                        href="/"
                        className="text-[#D9774C] flex items-center gap-2 hover:gap-3 transition-all group"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.78rem",
                          letterSpacing: "0.08em",
                        }}
                        data-ocid="story.link"
                      >
                        Learn More{" "}
                        <ArrowRight
                          size={15}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </a>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* ── Newsletter Banner ── */}
              <section
                className="relative overflow-hidden py-20 px-4 sm:px-6 text-white text-center"
                data-ocid="newsletter.section"
              >
                <img
                  src="/assets/generated/newsletter-bg.dim_1400x500.jpg"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(59,26,15,0.82) 0%, rgba(143,44,27,0.88) 100%)",
                  }}
                />
                <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-xl mx-auto"
                  >
                    <p
                      className="text-[#F5C2AB]/80 uppercase mb-4"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.65rem",
                        letterSpacing: "0.3em",
                      }}
                    >
                      Stay Connected
                    </p>
                    <h2
                      className="text-white mb-4"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 400,
                        fontSize: "clamp(2rem, 4vw, 2.5rem)",
                      }}
                    >
                      Join the Sacred Circle
                    </h2>
                    <p
                      className="text-[#F5C2AB]/70 mb-10"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.85rem",
                        fontWeight: 300,
                        lineHeight: 1.7,
                      }}
                    >
                      Receive rituals, stories, and sacred offerings in your
                      inbox.
                    </p>
                    <div className="flex gap-2 max-w-sm mx-auto">
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/35 focus:border-[#D9774C]"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.85rem",
                        }}
                        data-ocid="newsletter.input"
                      />
                      <button
                        type="button"
                        className="bg-[#D9774C] hover:bg-[#D8A790] px-5 py-2 rounded-md text-white transition-colors"
                        data-ocid="newsletter.submit_button"
                      >
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </section>
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <AppFooter />
      {/* Language Selection Popup */}
      {showLanguage && (
        <LanguageSelectionPopup onSelect={() => setShowLanguage(false)} />
      )}
      {/* Profile Screen overlay */}
      <AnimatePresence>
        {showProfile && <ProfileScreen onClose={() => setShowProfile(false)} />}
        <AnimatePresence>
          {showCart && <CartScreen onClose={() => setShowCart(false)} />}
        </AnimatePresence>
      </AnimatePresence>
    </div>
  );
}
