"use client";

import { useSettings } from "@/lib/useSettings";

export default function BilingualText({ en, vi }: { en: string; vi: string }) {
  const { language } = useSettings();
  return <>{language === "en" ? en : vi}</>;
}
