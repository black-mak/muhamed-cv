"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { DUR, EASE } from "@/lib/motion";
import { sound } from "@/lib/sound";
import { useDialog } from "@/lib/useDialog";
import { Go } from "./motion/Icon";
import type { MarkItem } from "./WorkTeaser";

/** One mark up close, with the construction grid on or off. */
export default function Inspector({ mark, onClose }: { mark: MarkItem | null; onClose: () => void }) {
  const { lang, pick } = useI18n();
  const ar = lang === "ar";
  const [grid, setGrid] = useState(true);
  const panel = useDialog<HTMLDivElement>(mark !== null, onClose);

  return (
    <AnimatePresence>
      {mark ? (
        <motion.div
          className="fixed inset-0 z-[210] grid place-items-center overflow-y-auto p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR.quick, ease: EASE.out }}
        >
          <div className="fixed inset-0 bg-bg/90" onClick={onClose} />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={pick(mark.title)}
            data-lenis-prevent
            className="relative w-full max-w-3xl border border-line-strong bg-bg p-5 sm:p-8"
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            exit={{ y: 16 }}
            transition={{ duration: DUR.quick, ease: EASE.out }}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <button
                type="button"
                aria-pressed={grid}
                onClick={() => {
                  sound.click("soft");
                  setGrid((v) => !v);
                }}
                className="chip"
              >
                {ar ? "الشبكة الهندسية" : "Geometry Grid"}
              </button>
              <button type="button" onClick={onClose} className="chip">
                {ar ? "إغلاق" : "Close"}
              </button>
            </div>
            <div className="relative aspect-[16/10] bg-surface">
              <Image src={mark.image} alt={pick(mark.title)} fill sizes="(max-width: 768px) 92vw, 700px" className="object-contain" />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity ${grid ? "opacity-40" : "opacity-0"}`}
              >
                <div className="inspect-grid absolute inset-0 opacity-50" />
                <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" fill="none" stroke="var(--seal)" strokeWidth=".4">
                  <path d="M80 0v100M0 50h160" />
                  <circle cx="80" cy="50" r="34" strokeDasharray="2 2" />
                </svg>
              </div>
            </div>
            <h3 className="t-3 mt-6">{pick(mark.title)}</h3>
            <p className="mt-1 text-faint">{pick(mark.craft)}</p>
            <p className="mt-3 text-muted">{pick(mark.geometry)}</p>
            <a href={mark.link} target="_blank" rel="noopener noreferrer" onClick={() => sound.click("crisp")} className="link mt-5">
              {ar ? "دراسة الحالة الكاملة بالاستوديو" : "Full Studio Case"}
              <Go />
            </a>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
