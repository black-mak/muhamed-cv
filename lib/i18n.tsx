"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Lang } from "./data";
import { viewTransition } from "./transition";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// UI chrome strings only — long-form content lives (bilingual) in data.ts.
const UI = {
  "nav.about": { en: "About", ar: "نبذة" },
  "nav.experience": { en: "Experience", ar: "الخبرة" },
  "nav.skills": { en: "Skills", ar: "المهارات" },
  "nav.credentials": { en: "Credentials", ar: "الشهادات" },
  "nav.contact": { en: "Contact", ar: "تواصل" },
  "nav.studio": { en: "Studio", ar: "الاستوديو" },
  "lang.toggle": { en: "العربية", ar: "EN" },
  "nav.work": { en: "Selected Marks", ar: "الأعمال" },
  "nav.tooling": { en: "R&D Tooling", ar: "أدوات العمل" },
  "nav.menu": { en: "Open menu", ar: "فتح القائمة" },
  "nav.close": { en: "Close menu", ar: "إغلاق القائمة" },
  "nav.sound": { en: "Sound", ar: "الصوت" },
  "nav.palette": { en: "Command Menu", ar: "لوحة الأوامر" },
  "theme.toggle": { en: "Toggle theme", ar: "تبديل السمة" },

  "section.experience": { en: "Experience", ar: "الخبرة العملية" },
  "section.education": { en: "Education", ar: "التعليم" },
  "section.skills": { en: "Skills & Expertise", ar: "المهارات والخبرات" },
  "section.credentials": { en: "Credentials", ar: "الشهادات" },
  "section.languages": { en: "Languages", ar: "اللغات" },
  "section.interests": { en: "Interests", ar: "الاهتمامات" },
  "section.connect": { en: "Connect", ar: "تواصل" },

  "idx.about": { en: "About", ar: "نبذة" },
  "idx.skills": { en: "Skills", ar: "المهارات" },
  "idx.experience": { en: "Experience", ar: "الخبرة" },
  "idx.credentials": { en: "Credentials", ar: "الشهادات" },
  "idx.contact": { en: "Contact", ar: "التواصل" },

  "cred.note": {
    en: "Formal training and continuous learning that support the practice. Click any card to view the certificate.",
    ar: "تدريب رسمي وتعلّم مستمر يدعمان الممارسة. اضغط أي بطاقة لعرض الشهادة.",
  },
  "cred.view": { en: "View certificate", ar: "عرض الشهادة" },
  "cred.close": { en: "Close", ar: "إغلاق" },

  "contact.title": { en: "Let's build your mark.", ar: "لِنَبْنِ علامتك." },
  "contact.note": { en: "Tap any value to copy it.", ar: "اضغط أي قيمة لنسخها." },
  "contact.copy": { en: "Copy", ar: "نسخ" },
  "contact.copied": { en: "Copied", ar: "تم النسخ" },
  "contact.email": { en: "Email", ar: "البريد" },
  "contact.phone": { en: "Phone · WhatsApp", ar: "الهاتف · واتساب" },
  "contact.whatsapp": { en: "WhatsApp", ar: "واتساب" },
  "contact.location": { en: "Location", ar: "الموقع" },
  "contact.open": { en: "Open", ar: "فتح" },
  "contact.behance": { en: "Behance · Portfolio", ar: "بيهانس · الأعمال" },

  "contact.vcard": { en: "Save contact (.vcf)", ar: "حفظ جهة الاتصال" },
  "contact.qrNote": { en: "Scan to open this CV on any device", ar: "امسح لفتح السيرة على أي جهاز" },
  "contact.actionsNote": {
    en: "Ready to start a project? Grab a copy of the résumé, save the contact, or head to the studio to see the full body of work.",
    ar: "جاهز لبدء مشروع؟ حمّل نسخة السيرة، احفظ جهة الاتصال، أو انتقل إلى الاستوديو لرؤية الأعمال كاملة.",
  },

  "footer.tagline": {
    en: "A premium logo & visual identity practice by Muhamed Alaa.",
    ar: "استوديو متميز للشعارات والهوية البصرية — محمد علاء.",
  },
  "footer.rights": { en: "© 2026 BLACK-MAK®", ar: "© ٢٠٢٦ BLACK-MAK®" },
  "footer.end": { en: "Designed with intent. Egypt · Working Worldwide.", ar: "مصمَّم بقصد. مصر · أعمل حول العالم." },

  "wa.msg": {
    en: "Hello BLACK-MAK, I saw your CV and I'd like to start a project. Here's a short brief: ",
    ar: "مرحبًا BLACK-MAK، شاهدت سيرتك وأودّ بدء مشروع. إليك ملخّصًا موجزًا: ",
  },
  "skills.note": {
    en: "A focused stack, deliberately narrow — the work goes deep on each of these.",
    ar: "مجموعة مركّزة وضيّقة عمدًا — العمل يتعمّق في كلٍّ منها.",
  },
} as const;

type Key = keyof typeof UI;

const I18nContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key) => string;
  pick: (b: { en: string; ar: string }) => string;
}>({
  lang: "en",
  setLang: () => {},
  t: (k) => UI[k].en,
  pick: (b) => b.en,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Before paint: an Arabic visitor should not watch the page flip.
  useIsoLayoutEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("bm-lang");
    } catch {
      // Storage is blocked: fall back to the browser's language.
    }
    if (saved === "ar" || saved === "en") {
      setLangState(saved);
    } else {
      const n = (navigator.language || "en").toLowerCase();
      const detected: Lang = n.indexOf("ar") === 0 ? "ar" : "en";
      setLangState(detected);
      try {
        localStorage.setItem("bm-lang", detected);
      } catch {}
    }
  }, []);

  // The boot script in the layout sets lang and dir before hydration, so this
  // only follows real changes (the first run would undo it for Arabic).
  const first = useRef(true);
  useIsoLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    viewTransition(() => flushSync(() => setLangState(l)));
    try {
      localStorage.setItem("bm-lang", l);
    } catch {}
  }, []);

  const t = useCallback((k: Key) => UI[k][lang] ?? UI[k].en, [lang]);
  const pick = useCallback((b: { en: string; ar: string }) => (lang === "ar" ? b.ar : b.en), [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </I18nContext.Provider>
  );
}

export const useI18n = () => useContext(I18nContext);
