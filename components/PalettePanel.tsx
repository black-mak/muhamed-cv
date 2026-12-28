"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { assetPath } from "@/lib/basePath";
import { profile, STUDIO_URL } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { DUR, EASE } from "@/lib/motion";
import { scrollToTarget } from "@/lib/scroll";
import { sound } from "@/lib/sound";
import { useDialog } from "@/lib/useDialog";

type Command = {
  id: string;
  en: string;
  ar: string;
  hintEn: string;
  hintAr: string;
  run: () => void;
};

export default function PalettePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, setLang } = useI18n();
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const [toast, setToast] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const panel = useDialog<HTMLDivElement>(open, onClose);
  const ar = lang === "ar";

  useEffect(() => {
    if (open) return;
    setQuery("");
    setAt(0);
  }, [open]);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);
  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [at]);

  const jump = (id: string) => () => {
    const el = document.getElementById(id);
    // Wait for the dialog to release the page before moving it.
    if (el) window.setTimeout(() => scrollToTarget(el), DUR.instant * 1000);
  };
  const visit = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
  const load = (path: string) => () => window.location.assign(assetPath(path));
  const copy = (text: string, label: string) => () => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => setToast(ar ? `تم نسخ ${label}` : `Copied ${label} to clipboard`))
      .catch(() => {});
  };

  const commands: Command[] = [
    { id: "nav-top", en: "Home / Executive Summary", ar: "الرئيسية / الملخص التنفيذي", hintEn: "Return to the top of the dossier", hintAr: "الرجوع لأعلى الصفحة", run: jump("top") },
    { id: "nav-work", en: "Selected Marks & Identity Work", ar: "نماذج الأعمال والشعارات المختارة", hintEn: "Curated identity systems & marks", hintAr: "استعراض الهويات والشعارات", run: jump("selected-work") },
    { id: "nav-skills", en: "Core Skills & Strategic Matrix", ar: "مصفوفة المهارات والخبرات الأساسية", hintEn: "Identity, typography, operations", hintAr: "الهوية، التايبوغرافي، الإدارة", run: jump("skills") },
    { id: "nav-experience", en: "Career & Operations Timeline", ar: "الخبرات والمسار المهني والقيادي", hintEn: "12+ years of design and leadership", hintAr: "١٢+ عاماً من التصميم والقيادة", run: jump("experience") },
    { id: "nav-credentials", en: "Certifications & Diplomas", ar: "الشهادات والدبلومات المعتمدة", hintEn: "Verified British Council, RCC & FDTC credentials", hintAr: "المركز البريطاني والروسي وFDTC", run: jump("credentials") },
    { id: "nav-contact", en: "Contact & Commission Inquiries", ar: "التواصل وطلب مشروع جديد", hintEn: "Direct channels and consultation", hintAr: "قنوات التواصل المباشرة", run: jump("contact") },
    { id: "doc-pdf", en: "Download Executive Visual CV (PDF)", ar: "تحميل السيرة الذاتية البصرية (PDF)", hintEn: "High-resolution curated print folio", hintAr: "ملف عالي الدقة ومصمم خصيصاً", run: visit(profile.cvPdf) },
    { id: "doc-ats", en: "Download ATS Corporate Resume (.DOCX)", ar: "تحميل نسخة الشركات المتوافقة مع ATS (.DOCX)", hintEn: "Machine-readable Word document for HR", hintAr: "ملف وورد متوافق مع أنظمة التوظيف", run: load("/cv/muhamed-alaa-ats-cv.docx") },
    { id: "doc-vcf", en: "Save vCard (.VCF) to Phone Contacts", ar: "حفظ كارت الاتصال الرقمي (vCard) في هاتفك", hintEn: "One-click contact card for iOS / Android", hintAr: "إضافة جهة الاتصال مباشرة", run: load("/muhamed-alaa.vcf") },
    { id: "action-print", en: "Print Executive CV (Swiss A4 Layout)", ar: "طباعة السيرة الذاتية (تنسيق A4 سويسري)", hintEn: "Optimized clean paper format (Ctrl+P)", hintAr: "تنسيق مخصص للطباعة الورقية الأنيقة", run: () => window.setTimeout(() => window.print(), DUR.quick * 1000) },
    { id: "studio-external", en: "Visit BLACK-MAK® Studio Website", ar: "زيارة استوديو BLACK-MAK® الرئيسي", hintEn: "Full archive, case studies, & estimator", hintAr: "الأرشيف الكامل وحاسبة المشروعات", run: visit(STUDIO_URL) },
    { id: "action-whatsapp", en: "Chat on WhatsApp (+20 100 246 2821)", ar: "محادثة فورية عبر واتساب (+20 100 246 2821)", hintEn: "Instant direct line with Muhamed Alaa", hintAr: "تواصل مباشر وسريع", run: visit(profile.whatsapp) },
    { id: "action-copy-email", en: "Copy Email Address", ar: "نسخ البريد الإلكتروني", hintEn: profile.email, hintAr: profile.email, run: copy(profile.email, "Email") },
    { id: "action-copy-phone", en: "Copy Phone Number", ar: "نسخ رقم الهاتف", hintEn: profile.phone, hintAr: profile.phone, run: copy(profile.phoneRaw, "Phone") },
    { id: "pref-lang", en: ar ? "Switch to English" : "التبديل إلى العربية", ar: ar ? "Switch to English" : "التبديل إلى العربية", hintEn: "Toggle interface language", hintAr: "تغيير لغة الموقع بالكامل", run: () => setLang(ar ? "en" : "ar") },
    { id: "pref-sound", en: sound.isMuted() ? "Unmute Acoustic Effects" : "Mute Acoustic Effects", ar: sound.isMuted() ? "تفعيل المؤثرات الصوتية" : "كتم المؤثرات الصوتية", hintEn: "Tactile web-audio click synthesizer", hintAr: "التحكم في الصوتيات التفاعلية", run: () => void sound.toggleMute() },
  ];
  const q = query.trim().toLowerCase();
  const shown = commands.filter((c) => !q || [c.en, c.ar, c.hintEn, c.hintAr].some((s) => s.toLowerCase().includes(q)));

  const pick = (c: Command | undefined) => {
    if (!c) return;
    sound.click("crisp");
    onClose();
    c.run();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      pick(shown[at]);
    }
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step || !shown.length) return;
    e.preventDefault();
    setAt((i) => (i + step + shown.length) % shown.length);
  };

  return (
    <>
      <p
        role="status"
        className={`fixed bottom-24 left-1/2 z-[220] -translate-x-1/2 bg-ink px-5 py-3 font-bold text-bg transition-opacity ${toast ? "" : "pointer-events-none opacity-0"}`}
      >
        {toast}
      </p>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.instant, ease: EASE.out }}
          >
            <div className="absolute inset-0 bg-bg/90" onClick={onClose} />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label={ar ? "قائمة سريعة" : "Quick actions"}
              data-lenis-prevent
              onKeyDown={onKeyDown}
              className="relative flex max-h-[72vh] w-full max-w-xl flex-col border border-line-strong bg-surface"
              initial={{ y: -12 }}
              animate={{ y: 0 }}
              exit={{ y: -12 }}
              transition={{ duration: DUR.quick, ease: EASE.out }}
            >
              <input
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={shown[at] ? `palette-${shown[at].id}` : undefined}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setAt(0);
                }}
                placeholder={ar ? "ابحث عن قسم، خدمة، أو إجراء سريع..." : "Type a command, section, or action..."}
                aria-label={ar ? "ابحث" : "Search commands"}
                className="min-h-[4rem] w-full border-b border-line bg-transparent px-5 text-lg outline-none placeholder:text-faint"
              />
              <ul ref={list} id="palette-list" role="listbox" className="overflow-y-auto p-2">
                {shown.map((c, i) => (
                  <li
                    key={c.id}
                    id={`palette-${c.id}`}
                    role="option"
                    aria-selected={i === at}
                    onClick={() => pick(c)}
                    onPointerMove={() => setAt(i)}
                    className={`cursor-pointer px-3 py-2.5 ${i === at ? "bg-ink text-bg" : ""}`}
                  >
                    <span className="block font-bold">{ar ? c.ar : c.en}</span>
                    <span dir="auto" className={`block text-sm ${i === at ? "" : "text-muted"}`}>
                      {ar ? c.hintAr : c.hintEn}
                    </span>
                  </li>
                ))}
                {!shown.length ? (
                  <li className="px-3 py-8 text-center text-muted">{ar ? "لا توجد نتائج مطابقة" : "No matching commands"}</li>
                ) : null}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
