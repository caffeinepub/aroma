import { Clock, Search, Star, Tag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 1,
    name: "Rooh Rose Incense Sticks",
    price: 135,
    originalPrice: 150,
    rating: 5.0,
    reviews: 37,
    category: "Incense",
    fragrance: "Rose",
    tags: ["meditation", "daily pooja", "home fragrance"],
    image: "/assets/uploads/Screenshot_20260318-020659-1.png",
  },
  {
    id: 2,
    name: "Mysore Sandalwood Incense Sticks",
    price: 175,
    originalPrice: 200,
    rating: 4.8,
    reviews: 52,
    category: "Incense",
    fragrance: "Sandalwood",
    tags: ["meditation", "rituals"],
    image: "/assets/uploads/Screenshot_20260318-020656-2.png",
  },
  {
    id: 3,
    name: "Jasmine Incense Sticks",
    price: 120,
    originalPrice: 140,
    rating: 4.6,
    reviews: 28,
    category: "Incense",
    fragrance: "Jasmine",
    tags: ["daily pooja", "home fragrance"],
    image: "/assets/uploads/Screenshot_20260318-020702-3.png",
  },
  {
    id: 4,
    name: "Havan Samagri Premium Pack",
    price: 299,
    originalPrice: 350,
    rating: 4.9,
    reviews: 64,
    category: "Havan Samagri",
    fragrance: null,
    tags: ["festivals", "rituals", "havan"],
    image: "/assets/uploads/Screenshot_20260318-020659-1.png",
  },
  {
    id: 5,
    name: "Complete Pooja Kit",
    price: 599,
    originalPrice: 699,
    rating: 4.7,
    reviews: 41,
    category: "Pooja Kits",
    fragrance: null,
    tags: ["daily pooja", "festivals", "gifting"],
    image: "/assets/uploads/Screenshot_20260318-020656-2.png",
  },
  {
    id: 6,
    name: "Rose Dhoop Sticks",
    price: 95,
    originalPrice: 110,
    rating: 4.5,
    reviews: 33,
    category: "Dhoop",
    fragrance: "Rose",
    tags: ["meditation", "stress relief"],
    image: "/assets/uploads/Screenshot_20260318-020702-3.png",
  },
  {
    id: 7,
    name: "Camphor Tablets (Pure)",
    price: 85,
    originalPrice: 100,
    rating: 4.8,
    reviews: 89,
    category: "Camphor",
    fragrance: null,
    tags: ["daily pooja", "rituals", "aarti"],
    image: "/assets/uploads/Screenshot_20260318-020656-2.png",
  },
  {
    id: 8,
    name: "Sandalwood Dhoop Cones",
    price: 145,
    originalPrice: 165,
    rating: 4.6,
    reviews: 25,
    category: "Dhoop",
    fragrance: "Sandalwood",
    tags: ["meditation", "relaxation"],
    image: "/assets/uploads/Screenshot_20260318-020659-1.png",
  },
  {
    id: 9,
    name: "Navratri Pooja Essentials Kit",
    price: 449,
    originalPrice: 525,
    rating: 4.9,
    reviews: 57,
    category: "Pooja Kits",
    fragrance: null,
    tags: ["festivals", "navratri", "rituals"],
    image: "/assets/uploads/Screenshot_20260318-020702-3.png",
  },
  {
    id: 10,
    name: "Aarti Accessories Set",
    price: 199,
    originalPrice: 240,
    rating: 4.7,
    reviews: 44,
    category: "Accessories",
    fragrance: null,
    tags: ["daily pooja", "aarti", "rituals"],
    image: "/assets/uploads/Screenshot_20260318-020656-2.png",
  },
];

const SYNONYMS: Record<string, string> = {
  agarbatti: "incense sticks",
  agarbati: "incense sticks",
  agarbathi: "incense sticks",
  dhup: "dhoop",
  dhoopbatti: "dhoop sticks",
  kapoor: "camphor",
  kapur: "camphor",
  pooja: "pooja",
  puja: "pooja",
  "hawan samagri": "havan samagri",
  "havan samgri": "havan samagri",
};

const BLOGS = [
  { title: "How to do daily pooja at home", readTime: "5 min", icon: "🕯️" },
  {
    title: "Benefits of incense sticks for meditation",
    readTime: "4 min",
    icon: "🌿",
  },
  { title: "Best dhoop for stress relief", readTime: "3 min", icon: "🧘" },
  { title: "Havan samagri complete guide", readTime: "6 min", icon: "🔥" },
  { title: "Diwali pooja essentials checklist", readTime: "4 min", icon: "✨" },
];

const TRENDING = [
  "incense sticks for meditation",
  "pooja kit for home",
  "organic dhoop sticks",
  "Diwali pooja items",
  "havan samagri",
  "camphor tablets",
];

const RITUALS = [
  "Ganesh puja items",
  "Navratri essentials",
  "havan samagri list",
  "aarti items",
  "Diwali essentials",
];

const INTENTS = [
  "for meditation",
  "for stress relief",
  "for daily pooja",
  "for festivals",
  "for gifting",
];

const CATEGORIES = [
  { name: "Incense", icon: "🪔" },
  { name: "Dhoop", icon: "🌫️" },
  { name: "Havan Samagri", icon: "🔥" },
  { name: "Pooja Kits", icon: "🛕" },
  { name: "Camphor", icon: "⬡" },
  { name: "Accessories", icon: "✨" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getRecentSearches(): string[] {
  try {
    return JSON.parse(localStorage.getItem("aroma_recent_searches") || "[]");
  } catch {
    return [];
  }
}

function saveRecentSearch(query: string) {
  const prev = getRecentSearches();
  const updated = [query, ...prev.filter((s) => s !== query)].slice(0, 10);
  localStorage.setItem("aroma_recent_searches", JSON.stringify(updated));
}

function removeRecentSearch(query: string) {
  const prev = getRecentSearches();
  localStorage.setItem(
    "aroma_recent_searches",
    JSON.stringify(prev.filter((s) => s !== query)),
  );
}

interface RecentProduct {
  id: number;
  name: string;
  price: number;
  image: string;
}

function getRecentViewed(): RecentProduct[] {
  try {
    return JSON.parse(localStorage.getItem("aroma_recent_viewed") || "[]");
  } catch {
    return [];
  }
}

function saveRecentViewed(product: RecentProduct) {
  const prev = getRecentViewed();
  const updated = [product, ...prev.filter((p) => p.id !== product.id)].slice(
    0,
    4,
  );
  localStorage.setItem("aroma_recent_viewed", JSON.stringify(updated));
}

function searchProducts(query: string) {
  const q = query.toLowerCase().trim();
  const resolved = SYNONYMS[q] || q;
  return PRODUCTS.filter((p) => {
    const haystack = [
      p.name.toLowerCase(),
      p.category.toLowerCase(),
      ...(p.tags || []),
      (p.fragrance || "").toLowerCase(),
    ].join(" ");
    return haystack.includes(q) || haystack.includes(resolved);
  });
}

function getDidYouMean(query: string): string | null {
  const q = query.toLowerCase().trim();
  for (const key of Object.keys(SYNONYMS)) {
    if (key.includes(q) || q.includes(key)) {
      return SYNONYMS[key];
    }
  }
  return null;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.6rem] font-bold tracking-[0.18em] uppercase text-[#D9774C] mb-2 mt-1">
      {children}
    </p>
  );
}

function Chip({
  label,
  onClick,
  active,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs border transition-all whitespace-nowrap ${
        active
          ? "bg-[#D9774C] text-white border-[#D9774C]"
          : "border-[#D8A790]/60 text-[#3B1A0F]/70 hover:bg-[#D9774C] hover:text-white hover:border-[#D9774C]"
      }`}
    >
      {label}
    </button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function SmartSearch({
  isOpen,
  onClose,
}: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [recentViewed, setRecentViewed] = useState<RecentProduct[]>([]);
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>(
    {},
  );
  const inputRef = useRef<HTMLInputElement>(null);

  // Load from localStorage when opening
  useEffect(() => {
    if (isOpen) {
      setRecentSearches(getRecentSearches());
      setRecentViewed(getRecentViewed());
      setQuery("");
      setActiveFilters({});
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSearch = useCallback((q: string) => {
    const text = q.trim();
    if (!text) return;
    saveRecentSearch(text);
    setRecentSearches(getRecentSearches());
    setQuery(text);
  }, []);

  const handleProductClick = useCallback((product: (typeof PRODUCTS)[0]) => {
    saveRecentViewed({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setRecentViewed(getRecentViewed());
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch(query);
  };

  const removeSearch = (s: string) => {
    removeRecentSearch(s);
    setRecentSearches(getRecentSearches());
  };

  const toggleFilter = (group: string, value: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      [group]: prev[group] === value ? "" : value,
    }));
  };

  const isTyping = query.trim().length >= 1;
  let results = isTyping ? searchProducts(query) : [];

  // Apply active filters
  if (isTyping) {
    if (activeFilters.fragrance) {
      results = results.filter(
        (p) =>
          p.fragrance?.toLowerCase() === activeFilters.fragrance.toLowerCase(),
      );
    }
    if (activeFilters.type) {
      results = results.filter((p) => {
        const t = activeFilters.type.toLowerCase();
        if (t === "incense sticks") return p.category === "Incense";
        if (t === "dhoop") return p.category === "Dhoop";
        if (t === "cones") return p.name.toLowerCase().includes("cone");
        return true;
      });
    }
    if (activeFilters.price) {
      results = results.filter((p) => {
        if (activeFilters.price === "Under ₹100") return p.price < 100;
        if (activeFilters.price === "₹100-₹300")
          return p.price >= 100 && p.price <= 300;
        if (activeFilters.price === "₹300+") return p.price > 300;
        return true;
      });
    }
    if (activeFilters.purpose) {
      results = results.filter((p) =>
        p.tags.some((t) =>
          t.toLowerCase().includes(activeFilters.purpose.toLowerCase()),
        ),
      );
    }
  }

  const didYouMean = isTyping ? getDidYouMean(query) : null;
  const blogResults = isTyping
    ? BLOGS.filter((b) => b.title.toLowerCase().includes(query.toLowerCase()))
    : BLOGS.slice(0, 3);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            data-ocid="search.modal"
          />

          {/* Dropdown panel */}
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed top-[72px] left-0 right-0 z-50 mx-auto max-w-4xl px-3 sm:px-6"
          >
            <div className="bg-white rounded-2xl shadow-2xl border border-[#D8A790]/30 overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[#D8A790]/20">
                <Search size={18} className="text-[#D9774C] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search incense, dhoop, pooja kits…"
                  className="flex-1 bg-transparent outline-none text-[#3B1A0F] placeholder:text-[#3B1A0F]/40 text-sm"
                  data-ocid="search.input"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-[#3B1A0F]/40 hover:text-[#D9774C] transition-colors"
                    data-ocid="search.close_button"
                  >
                    <X size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[#3B1A0F]/40 hover:text-[#D9774C] transition-colors pl-2 border-l border-[#D8A790]/30"
                  data-ocid="search.cancel_button"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="overflow-y-auto max-h-[75vh] p-4 space-y-5">
                {/* ── TYPING STATE ── */}
                {isTyping ? (
                  <>
                    {/* Did you mean */}
                    {didYouMean && didYouMean !== query.toLowerCase() && (
                      <div className="flex items-center gap-2 bg-[#FDF6F0] rounded-lg px-3 py-2">
                        <span className="text-xs text-[#3B1A0F]/60">
                          Did you mean:
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSearch(didYouMean)}
                          className="text-xs font-semibold text-[#D9774C] hover:underline"
                          data-ocid="search.secondary_button"
                        >
                          {didYouMean}
                        </button>
                      </div>
                    )}

                    {/* Product results */}
                    {results.length > 0 ? (
                      <div>
                        <SectionLabel>Products</SectionLabel>
                        <div className="space-y-1" data-ocid="search.list">
                          {results.slice(0, 6).map((p, i) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => handleProductClick(p)}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#FDF6F0] transition-colors text-left"
                              data-ocid={`search.item.${i + 1}`}
                            >
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-12 h-12 rounded-lg object-cover shrink-0 border border-[#D8A790]/20"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-[#3B1A0F] truncate">
                                  {p.name}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-xs font-bold text-[#D9774C]">
                                    ₹{p.price}
                                  </span>
                                  <span className="text-xs text-[#3B1A0F]/40 line-through">
                                    ₹{p.originalPrice}
                                  </span>
                                  <span className="flex items-center gap-0.5 text-[10px] text-amber-500">
                                    <Star size={10} fill="currentColor" />
                                    {p.rating}
                                  </span>
                                </div>
                              </div>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D8A790]/20 text-[#8F2C1B] shrink-0">
                                {p.category}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div
                        className="text-center py-6 text-[#3B1A0F]/50 text-sm"
                        data-ocid="search.empty_state"
                      >
                        No products found for "{query}"
                      </div>
                    )}

                    {/* Filter chips */}
                    <div className="border-t border-[#D8A790]/20 pt-3">
                      <SectionLabel>Filter Results</SectionLabel>
                      <div className="space-y-2">
                        <div>
                          <span className="text-[10px] text-[#3B1A0F]/50 mr-2">
                            Price:
                          </span>
                          <div className="inline-flex flex-wrap gap-1.5">
                            {["Under ₹100", "₹100-₹300", "₹300+"].map((f) => (
                              <Chip
                                key={f}
                                label={f}
                                active={activeFilters.price === f}
                                onClick={() => toggleFilter("price", f)}
                              />
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#3B1A0F]/50 mr-2">
                            Fragrance:
                          </span>
                          <div className="inline-flex flex-wrap gap-1.5">
                            {["Rose", "Sandalwood", "Jasmine", "Lavender"].map(
                              (f) => (
                                <Chip
                                  key={f}
                                  label={f}
                                  active={activeFilters.fragrance === f}
                                  onClick={() => toggleFilter("fragrance", f)}
                                />
                              ),
                            )}
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#3B1A0F]/50 mr-2">
                            Type:
                          </span>
                          <div className="inline-flex flex-wrap gap-1.5">
                            {["Incense Sticks", "Dhoop", "Cones"].map((f) => (
                              <Chip
                                key={f}
                                label={f}
                                active={activeFilters.type === f}
                                onClick={() => toggleFilter("type", f)}
                              />
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] text-[#3B1A0F]/50 mr-2">
                            Purpose:
                          </span>
                          <div className="inline-flex flex-wrap gap-1.5">
                            {[
                              "meditation",
                              "daily pooja",
                              "festivals",
                              "rituals",
                            ].map((f) => (
                              <Chip
                                key={f}
                                label={f}
                                active={activeFilters.purpose === f}
                                onClick={() => toggleFilter("purpose", f)}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Blog articles */}
                    {blogResults.length > 0 && (
                      <div>
                        <SectionLabel>From Our Blog</SectionLabel>
                        <div className="space-y-1">
                          {blogResults.map((b, i) => (
                            <button
                              key={b.title}
                              type="button"
                              onClick={() => handleSearch(b.title)}
                              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#FDF6F0] transition-colors text-left"
                              data-ocid={`search.item.${i + 10}`}
                            >
                              <span className="text-lg shrink-0">{b.icon}</span>
                              <span className="flex-1 text-sm text-[#3B1A0F]">
                                {b.title}
                              </span>
                              <span className="text-[10px] text-[#3B1A0F]/40">
                                {b.readTime} read
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  /* ── DEFAULT STATE ── */
                  <>
                    {/* Recent searches */}
                    {recentSearches.length > 0 && (
                      <div>
                        <SectionLabel>Recent Searches</SectionLabel>
                        <div className="space-y-0.5">
                          {recentSearches.slice(0, 5).map((s, i) => (
                            <div
                              key={s}
                              className="flex items-center gap-2 group"
                              data-ocid={`search.item.${i + 1}`}
                            >
                              <button
                                type="button"
                                onClick={() => handleSearch(s)}
                                className="flex-1 flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#FDF6F0] transition-colors text-left"
                              >
                                <Clock
                                  size={13}
                                  className="text-[#D8A790] shrink-0"
                                />
                                <span className="text-sm text-[#3B1A0F]/70">
                                  {s}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => removeSearch(s)}
                                className="p-1.5 opacity-0 group-hover:opacity-100 text-[#3B1A0F]/30 hover:text-[#D9774C] transition-all"
                                data-ocid="search.delete_button"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recently viewed */}
                    {recentViewed.length > 0 && (
                      <div>
                        <SectionLabel>Recently Viewed</SectionLabel>
                        <div className="flex gap-3 overflow-x-auto pb-1">
                          {recentViewed.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              className="shrink-0 flex flex-col items-center gap-1.5 w-20"
                              onClick={() => handleSearch(p.name)}
                            >
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-16 h-16 rounded-xl object-cover border border-[#D8A790]/20"
                              />
                              <span className="text-[10px] text-[#3B1A0F]/70 text-center leading-tight line-clamp-2">
                                {p.name}
                              </span>
                              <span className="text-[11px] font-bold text-[#D9774C]">
                                ₹{p.price}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Trending */}
                    <div>
                      <SectionLabel>🔥 Trending Searches</SectionLabel>
                      <div className="flex flex-wrap gap-2">
                        {TRENDING.map((t) => (
                          <Chip
                            key={t}
                            label={t}
                            onClick={() => handleSearch(t)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Categories */}
                    <div>
                      <SectionLabel>Shop by Category</SectionLabel>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {CATEGORIES.map((c) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => handleSearch(c.name)}
                            className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-[#D8A790]/30 hover:border-[#D9774C] hover:bg-[#FDF6F0] transition-all group"
                            data-ocid="search.button"
                          >
                            <span className="text-2xl">{c.icon}</span>
                            <span className="text-[10px] font-medium text-[#3B1A0F]/70 group-hover:text-[#D9774C] text-center leading-tight">
                              {c.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Ritual occasions */}
                    <div>
                      <SectionLabel>🛕 Ritual Occasions</SectionLabel>
                      <div className="flex flex-wrap gap-2">
                        {RITUALS.map((r) => (
                          <Chip
                            key={r}
                            label={r}
                            onClick={() => handleSearch(r)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Intent-based */}
                    <div>
                      <SectionLabel>🧘 Shop by Intent</SectionLabel>
                      <div className="flex flex-wrap gap-2">
                        {INTENTS.map((intent) => (
                          <Chip
                            key={intent}
                            label={intent}
                            onClick={() => handleSearch(intent)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Blog */}
                    <div>
                      <SectionLabel>From Our Blog</SectionLabel>
                      <div className="space-y-1">
                        {BLOGS.slice(0, 3).map((b, i) => (
                          <button
                            key={b.title}
                            type="button"
                            onClick={() => handleSearch(b.title)}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#FDF6F0] transition-colors text-left"
                            data-ocid={`search.item.${i + 20}`}
                          >
                            <span className="text-lg shrink-0">{b.icon}</span>
                            <span className="flex-1 text-sm text-[#3B1A0F]">
                              {b.title}
                            </span>
                            <div className="flex items-center gap-1 text-[10px] text-[#3B1A0F]/40">
                              <Tag size={10} />
                              {b.readTime} read
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
