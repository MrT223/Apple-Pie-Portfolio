"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AppleBlossoms, HeartApple, RotatingStars } from "./AppleAnimations";
import AdminPasswordModal from "./AdminPasswordModal";
import { useSettings } from "@/lib/useSettings";
import { DEFAULT_SETTINGS, DEFAULT_EN_CONTENT } from "@/lib/defaultData";

// Secret sequence to trigger admin mode
// Order: #OC / Character -> #fanart -> #illustration -> #chibi cute
const SECRET_SEQUENCE = [
  "OC / Character",
  "fanart",
  "illustration",
  "chibi cute",
];

export default function HeroSection() {
  const router = useRouter();
  const { settings, language } = useSettings();
  const artistName =
    language === "en"
      ? settings.en?.artist_name || settings.artist_name || DEFAULT_EN_CONTENT.artist_name
      : settings.artist_name || DEFAULT_SETTINGS.artist_name;

  // Secret admin trigger state
  const [seqStep, setSeqStep] = useState(0);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Admin Modal state
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  // Auto-fit artist name on a single line
  const nameContainerRef = useRef<HTMLDivElement>(null);
  const nameHeadingRef = useRef<HTMLHeadingElement>(null);
  const [nameFontSize, setNameFontSize] = useState<number | null>(null);

  const fitArtistName = useCallback(() => {
    const container = nameContainerRef.current;
    const heading = nameHeadingRef.current;
    if (!container || !heading) return;

    const baseSize = window.innerWidth >= 640 ? 48 : 36;
    heading.style.fontSize = `${baseSize}px`;

    const availableWidth = container.clientWidth;
    const textWidth = heading.scrollWidth;

    if (textWidth > availableWidth && availableWidth > 0) {
      const fitted = Math.max(16, Math.floor(baseSize * (availableWidth / textWidth) * 0.97));
      heading.style.fontSize = `${fitted}px`;
      setNameFontSize(fitted);
    } else {
      setNameFontSize(baseSize);
    }
  }, []);

  useEffect(() => {
    fitArtistName();
    window.addEventListener("resize", fitArtistName);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(fitArtistName);
    }
    return () => window.removeEventListener("resize", fitArtistName);
  }, [artistName, fitArtistName]);

  const handleTagClick = (tag: string) => {
    // Clear existing timer
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    // Set 8-second reset timer in case clicks are interrupted
    resetTimerRef.current = setTimeout(() => {
      setSeqStep(0);
    }, 8000);

    const expectedTag = SECRET_SEQUENCE[seqStep];

    if (tag === expectedTag) {
      const nextStep = seqStep + 1;
      if (nextStep === SECRET_SEQUENCE.length) {
        // Correct sequence completed!
        setSeqStep(0);
        if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

        // If already authenticated in this browser session, go straight to /admin
        if (typeof window !== "undefined" && sessionStorage.getItem("apple_admin_token")) {
          router.push("/admin");
          return;
        }

        // Otherwise open password prompt
        setIsPasswordModalOpen(true);
      } else {
        setSeqStep(nextStep);
      }
    } else if (tag === SECRET_SEQUENCE[0]) {
      // If clicked the first tag in sequence, restart at step 1
      setSeqStep(1);
    } else {
      // Wrong tag
      setSeqStep(0);
    }
  };

  const handleAuthSuccess = () => {
    setIsPasswordModalOpen(false);
    // Transport to the full-page Admin Dashboard!
    router.push("/admin");
  };

  return (
    <>
      <section
        id="hero"
        className="relative min-h-[72vh] flex flex-col items-center justify-center overflow-hidden pt-12 pb-10"
      >
        {/* Background pattern */}
        <div className="absolute inset-0 plaid-bg opacity-30" />

        {/* Rotating white stars in background */}
        <RotatingStars />

        {/* Apple blossoms */}
        <AppleBlossoms count={12} />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-5 sm:px-6 w-full max-w-md mx-auto animate-[fade-in-up_0.8s_ease-out_forwards]">
          {/* Apple avatar frame */}
          <div className="relative mb-6">
            {/* Gingham circle frame */}
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full gingham-bg p-1.5 shadow-xl animate-[pulse-gentle_3s_ease-in-out_infinite]">
              <div className="w-full h-full rounded-full bg-cream flex items-center justify-center overflow-hidden border-2 border-white relative">
                <Image
                  src="/avt.jpg"
                  alt="Artist Avatar"
                  fill
                  sizes="(max-width: 768px) 128px, 144px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Decorative stickers */}
            <div className="absolute -top-2 -right-2 animate-[floating_4s_ease-in-out_infinite]">
              <HeartApple size={34} />
            </div>
            <div className="absolute -bottom-1 -left-3 text-2xl animate-[sway_3s_ease-in-out_infinite]">
              ⭐
            </div>
          </div>

          {/* Artist name */}
          <div ref={nameContainerRef} className="w-full flex justify-center mb-3">
            <h1
              ref={nameHeadingRef}
              style={nameFontSize ? { fontSize: `${nameFontSize}px` } : undefined}
              className="font-[family-name:var(--font-family-display)] text-4xl sm:text-5xl text-apple-red text-shadow-cute whitespace-nowrap leading-tight"
            >
              {artistName}
            </h1>
          </div>

          {/* Subtitle */}
          <div className="mb-6">
            <p className="text-base sm:text-lg text-[#4A2810] font-bold">
              ✿ Digital Illustrator ✿
            </p>
          </div>

          {/* Tags with Secret Easter Egg Trigger
              Note: Absolutely NO visual cues, active scale, sound or animation on click!
              Kept clean and indistinguishable from normal tags. */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {["illustration", "OC / Character", "fanart", "chibi cute"].map((tag) => (
              <span
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="px-4 py-1.5 text-xs sm:text-sm font-bold rounded-full bg-apple-red-50 text-apple-red border border-apple-red/25 shadow-xs hover:bg-apple-red hover:text-white transition-colors duration-300 cursor-default select-none active:bg-apple-red-50 active:text-apple-red"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <a
            href="/pricing"
            id="hero-cta"
            className="
              inline-flex items-center gap-3 px-8 py-3.5
              bg-apple-red text-white font-extrabold text-base rounded-full
              shadow-xl shadow-apple-red/30
              hover:bg-apple-red-dark hover:scale-105
              active:scale-95 transition-all duration-300
              cursor-pointer
            "
          >
            <span className="text-lg animate-[wobble_2s_ease-in-out_infinite]">🍎</span>
            <span>{language === "en" ? "View Commission Prices" : "Xem Bảng Giá Commission"}</span>
          </a>
        </div>
      </section>

      {/* Admin Password Modal - Secret Gateway */}
      <AdminPasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}
