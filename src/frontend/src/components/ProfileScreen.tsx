import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Bookmark,
  ChevronRight,
  CreditCard,
  Gift,
  LifeBuoy,
  List,
  MapPin,
  Pencil,
  ShoppingBag,
  Star,
  User,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";

interface ProfileScreenProps {
  onClose: () => void;
}

const menuItems = [
  { icon: Bookmark, label: "Save for later" },
  { icon: List, label: "Saved lists" },
  { icon: CreditCard, label: "Saved payments" },
  { icon: Star, label: "Ratings & reviews" },
  { icon: BadgeCheck, label: "Card / membership" },
  { icon: LifeBuoy, label: "Support & FAQs" },
  { icon: Gift, label: "Gift cards" },
  { icon: Bell, label: "Notifications" },
];

const quickActions = [
  { icon: ShoppingBag, label: "Orders" },
  { icon: Wallet, label: "Wallet" },
  { icon: MapPin, label: "Address" },
];

export default function ProfileScreen({ onClose }: ProfileScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed inset-0 z-50 bg-[#F5F5F7] overflow-y-auto"
      data-ocid="profile.page"
    >
      {/* Back button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 left-4 z-10 flex items-center gap-1.5 text-[#6B7280] hover:text-[#1F2937] transition-colors"
        data-ocid="profile.close_button"
        aria-label="Go back"
      >
        <ArrowLeft size={20} strokeWidth={2} />
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          Back
        </span>
      </button>

      {/* Scrollable content */}
      <div
        className="mx-auto py-16 pb-12"
        style={{ maxWidth: 390, padding: "64px 16px 48px" }}
      >
        {/* ── Profile Card ── */}
        <div
          className="relative overflow-hidden rounded-3xl bg-white mb-5"
          style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}
          data-ocid="profile.card"
        >
          {/* Dot pattern background */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle, #D8A790 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(248,244,240,0.88) 100%)",
            }}
          />
          {/* Card content */}
          <div className="relative flex items-center gap-4 px-5 py-5">
            {/* Avatar */}
            <div
              className="flex-shrink-0 w-14 h-14 rounded-full bg-[#F3F4F6] flex items-center justify-center"
              style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.08)" }}
            >
              <User size={26} color="#9CA3AF" strokeWidth={1.5} />
            </div>
            {/* Text */}
            <div className="flex-1 min-w-0">
              <p
                className="text-[#1F2937] font-semibold leading-tight truncate"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "1rem",
                }}
              >
                Your Name
              </p>
              <p
                className="text-[#9CA3AF] mt-0.5 truncate"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.8rem",
                }}
              >
                your@email.com
              </p>
            </div>
            {/* Edit button */}
            <button
              type="button"
              className="flex-shrink-0 w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-[#F9FAFB] transition-colors"
              style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}
              data-ocid="profile.edit_button"
              aria-label="Edit profile"
            >
              <Pencil size={15} color="#9CA3AF" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* ── Quick Actions ── */}
        <div
          className="bg-white rounded-3xl mb-5 px-4 py-5"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
        >
          <div className="flex items-start justify-around">
            {quickActions.map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex flex-col items-center gap-2 group"
                data-ocid={`profile.${label.toLowerCase()}.button`}
              >
                <div
                  className="w-14 h-14 rounded-full bg-[#F9FAFB] flex items-center justify-center group-hover:bg-[#F3F4F6] transition-colors"
                  style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}
                >
                  <Icon size={22} color="#9CA3AF" strokeWidth={1.6} />
                </div>
                <span
                  className="text-[#6B7280]"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                  }}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Menu List ── */}
        <div
          className="bg-white rounded-3xl mb-6 overflow-hidden"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
        >
          {menuItems.map(({ icon: Icon, label }, idx) => (
            <div key={label} data-ocid={`profile.menu.item.${idx + 1}`}>
              <button
                type="button"
                className="w-full flex items-center gap-4 px-5 hover:bg-[#FAFAFA] transition-colors"
                style={{ height: 52 }}
              >
                <div className="flex-shrink-0 w-8 flex justify-center">
                  <Icon size={19} color="#9CA3AF" strokeWidth={1.7} />
                </div>
                <span
                  className="flex-1 text-left text-[#1F2937]"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.9rem",
                    fontWeight: 500,
                  }}
                >
                  {label}
                </span>
                <ChevronRight size={15} color="#D1D5DB" strokeWidth={2} />
              </button>
              {idx < menuItems.length - 1 && (
                <div className="ml-16 mr-5 h-px bg-[#F3F4F6]" />
              )}
            </div>
          ))}
        </div>

        {/* ── More Features ── */}
        <div>
          <h3
            className="text-[#1F2937] mb-3"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            More Features
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {["Refer & Earn", "AROMA Rewards"].map((title) => (
              <div
                key={title}
                className="bg-white rounded-2xl px-4 py-4 flex flex-col gap-2 opacity-60"
                style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
              >
                <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#D1D5DB]" />
                </div>
                <p
                  className="text-[#9CA3AF]"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                  }}
                >
                  {title}
                </p>
                <span
                  className="inline-block text-[#C4B5FD] bg-[#F5F3FF] rounded-full px-2 py-0.5"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                  }}
                >
                  Coming soon
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p
          className="text-center text-[#D1D5DB] mt-8"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "0.72rem",
          }}
        >
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-[#9CA3AF] transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </motion.div>
  );
}
