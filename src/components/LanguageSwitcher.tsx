"use client";

import React from "react";
import { useSettings } from "@/lib/useSettings";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useSettings();

  return (
    <div
      className="fixed top-3 right-3 sm:right-auto sm:left-1/2 sm:translate-x-[110px] z-50"
      style={{ top: "max(0.75rem, env(safe-area-inset-top, 0.75rem))" }}
    >
      <div
        role="group"
        aria-label="Language switcher"
        className="inline-flex items-center bg-white/90 backdrop-blur-md border-2 border-apple-red/20 rounded-full p-1 shadow-md"
      >
        <button
          type="button"
          onClick={() => setLanguage("en")}
          className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-extrabold transition-all duration-200 cursor-pointer ${
            language === "en"
              ? "bg-apple-red text-white shadow-xs"
              : "text-[#4A2810]/70 hover:text-[#4A2810]"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLanguage("vi")}
          className={`px-3 py-1.5 min-h-[34px] rounded-full text-xs font-extrabold transition-all duration-200 cursor-pointer ${
            language === "vi"
              ? "bg-apple-red text-white shadow-xs"
              : "text-[#4A2810]/70 hover:text-[#4A2810]"
          }`}
        >
          VI
        </button>
      </div>
    </div>
  );
}
