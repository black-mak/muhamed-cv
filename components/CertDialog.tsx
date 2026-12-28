"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import type { Cert } from "@/lib/data";
import { DUR, EASE } from "@/lib/motion";
import { useDialog } from "@/lib/useDialog";
import { Go } from "./motion/Icon";

export default function CertDialog({ cert, onClose }: { cert: Cert | null; onClose: () => void }) {
  const { t, pick, lang } = useI18n();
  const panel = useDialog<HTMLDivElement>(cert !== null, onClose);

  return (
    <AnimatePresence>
      {cert ? (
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
            aria-label={pick(cert.title)}
            data-lenis-prevent
            className="relative w-full max-w-4xl border border-line-strong bg-bg p-5 sm:p-8"
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            exit={{ y: 16 }}
            transition={{ duration: DUR.quick, ease: EASE.out }}
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <h3 className="t-3">{pick(cert.title)}</h3>
                <p className="mt-1 text-muted">
                  {pick(cert.org)} <span className="force-ltr tabular-nums">{cert.years}</span>
                </p>
              </div>
              <button type="button" onClick={onClose} className="chip">
                {t("cred.close")}
              </button>
            </div>
            <div className="relative mt-6 aspect-[1.414/1] bg-surface">
              <Image src={cert.full} alt={pick(cert.title)} fill sizes="(max-width: 768px) 92vw, 830px" className="object-contain" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              <p className="text-muted">{pick(cert.note)}</p>
              <a href={cert.full} target="_blank" rel="noopener noreferrer" className="link">
                {lang === "ar" ? "عرض الأصل بالدقة الكاملة" : "High-Res"}
                <Go />
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
