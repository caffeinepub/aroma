import { Check, Globe } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const LANGUAGES = [
  { code: "hi", native: "हिन्दी", english: "Hindi" },
  { code: "bn", native: "বাংলা", english: "Bengali" },
  { code: "or", native: "ଓଡ଼ିଆ", english: "Odia" },
  { code: "mr", native: "मराठी", english: "Marathi" },
  { code: "te", native: "తెలుగు", english: "Telugu" },
  { code: "ta", native: "தமிழ்", english: "Tamil" },
  { code: "gu", native: "ગુજરાતી", english: "Gujarati" },
  { code: "ur", native: "اردو", english: "Urdu", rtl: true },
  { code: "kn", native: "ಕನ್ನಡ", english: "Kannada" },
  { code: "ml", native: "മലയാളം", english: "Malayalam" },
  { code: "en", native: "English", english: "English" },
];

interface LanguageSelectionPopupProps {
  onSelect: (code: string) => void;
}

export function LanguageSelectionPopup({
  onSelect,
}: LanguageSelectionPopupProps) {
  const [selected, setSelected] = useState<string>("en");

  const handleContinue = () => {
    localStorage.setItem("aroma_language", selected);
    onSelect(selected);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
        style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-ocid="language.modal"
      >
        <motion.div
          className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 16 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        >
          {/* Header */}
          <div
            className="pt-8 pb-5 px-6 text-center"
            style={{
              background: "linear-gradient(145deg, #FFF5EE 0%, #FDE8D8 100%)",
            }}
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <img
                src="/assets/generated/aroma-logo-transparent.dim_300x300.png"
                alt="AROMA"
                className="h-9 w-9 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <span
                className="font-bold tracking-[0.2em] text-xl"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "#3B1A0F",
                }}
              >
                AROMA
              </span>
            </div>
            <p
              className="text-xs tracking-[0.18em] mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "#D9774C" }}
            >
              THE SACRED MADE BEAUTIFUL
            </p>
            <div className="flex items-center justify-center gap-2 mb-1">
              <Globe size={16} style={{ color: "#8F2C1B" }} />
              <h2
                className="text-base font-semibold"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "#3B1A0F",
                }}
              >
                Choose your language
              </h2>
            </div>
            <p
              className="text-xs"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#8F2C1B",
                opacity: 0.7,
              }}
            >
              भाषा चुनें
            </p>
          </div>

          {/* Language List */}
          <div
            className="overflow-y-auto px-3 py-3"
            style={{ maxHeight: "300px" }}
          >
            {LANGUAGES.map((lang, i) => {
              const isSelected = selected === lang.code;
              return (
                <motion.button
                  key={lang.code}
                  onClick={() => setSelected(lang.code)}
                  className="w-full flex items-center justify-between px-4 py-3 mb-1.5 rounded-xl transition-all cursor-pointer text-left"
                  style={{
                    background: isSelected ? "#FFF5EE" : "transparent",
                    borderLeft: isSelected
                      ? "3px solid #D9774C"
                      : "3px solid transparent",
                  }}
                  whileTap={{ scale: 0.98 }}
                  data-ocid={`language.item.${i + 1}`}
                >
                  <div className="flex flex-col" dir={lang.rtl ? "rtl" : "ltr"}>
                    <span
                      className="font-semibold text-base leading-tight"
                      style={{
                        fontFamily: "system-ui, sans-serif",
                        color: isSelected ? "#8F2C1B" : "#3B1A0F",
                      }}
                    >
                      {lang.native}
                    </span>
                    <span
                      className="text-xs mt-0.5"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        color: isSelected ? "#D9774C" : "#9C7A6B",
                      }}
                    >
                      {lang.english}
                    </span>
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: "#D9774C" }}
                    >
                      <Check size={14} color="white" strokeWidth={3} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Continue Button */}
          <div className="px-5 pb-6 pt-2">
            <motion.button
              onClick={handleContinue}
              className="w-full py-3.5 rounded-full text-white font-semibold tracking-wide"
              style={{
                background: "#D9774C",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.95rem",
                letterSpacing: "0.05em",
              }}
              whileHover={{ scale: 1.02, background: "#C4603A" }}
              whileTap={{ scale: 0.98 }}
              data-ocid="language.submit_button"
            >
              Continue &nbsp;→
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
