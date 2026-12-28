"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { profile, STUDIO_URL } from "@/lib/data";
import { sound } from "@/lib/sound";
import { assetPath } from "@/lib/basePath";
import SectionHead from "./SectionHead";
import { Down, Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";

type Row = { key: string; label: string; value: string; latin?: boolean; copy?: string; href?: string; open?: string };

export default function Contact() {
  const { t, pick, lang } = useI18n();
  const ar = lang === "ar";
  const [copied, setCopied] = useState("");

  const copy = (r: Row) => {
    navigator.clipboard
      ?.writeText(r.copy ?? "")
      .then(() => {
        sound.click("crisp");
        setCopied(r.key);
        setTimeout(() => setCopied((c) => (c === r.key ? "" : c)), 2000);
      })
      .catch(() => {});
  };

  const rows: Row[] = [
    { key: "email", label: t("contact.email"), value: profile.email, latin: true, copy: profile.email, href: `mailto:${profile.email}` },
    { key: "wa", label: t("contact.phone"), value: profile.phone, latin: true, copy: profile.phoneRaw, href: profile.whatsapp, open: t("contact.whatsapp") },
    { key: "behance", label: t("contact.behance"), value: "Muhmed-alaa-el-bank", latin: true, href: "https://www.behance.net/Muhmed-alaa-el-bank" },
    { key: "loc", label: t("contact.location"), value: pick(profile.location) },
  ];

  return (
    <section id="contact" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("idx.contact")} title={t("contact.title")} note={t("contact.note")} />

        <div className="grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
          <Reveal as="ul" className="border-t border-line lg:col-span-7">
            {rows.map((r) => (
              <li key={r.key} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line py-5">
                <div className="min-w-0">
                  <p className="text-[0.95rem] text-muted">{r.label}</p>
                  <p className={`mt-0.5 break-words text-[1.15rem] font-bold ${r.latin ? "latin force-ltr !leading-normal" : ""}`}>{r.value}</p>
                </div>
                <div className="no-print flex gap-2">
                  {r.copy ? (
                    <button type="button" onClick={() => copy(r)} className="chip" aria-live="polite">
                      {copied === r.key ? t("contact.copied") : t("contact.copy")}
                    </button>
                  ) : null}
                  {r.href ? (
                    <a
                      href={r.href}
                      onClick={() => sound.click("pop")}
                      className="chip"
                      {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {r.open ?? t("contact.open")}
                      <Go />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </Reveal>

          <Reveal className="no-print lg:col-span-5">
            <p className="lede">{t("contact.actionsNote")}</p>
            <div className="mt-7 flex flex-col gap-3">
              <a href={profile.cvPdf} download="Muhamed-Alaa-Visual-CV.pdf" data-magnetic onClick={() => sound.click("crisp")} className="btn btn-light">
                {ar ? "تحميل السيرة الذاتية البصرية (PDF)" : "Executive Visual CV (PDF)"}
                <Down />
              </a>
              <a href={assetPath("/cv/muhamed-alaa-ats-cv.docx")} download="Muhamed-Alaa-ATS-CV.docx" onClick={() => sound.click("soft")} className="btn btn-ghost">
                {ar ? "تحميل نسخة الـ ATS للشركات (.DOCX)" : "ATS-Friendly Resume (.DOCX)"}
                <Down />
              </a>
              <a href={profile.vcf} download onClick={() => sound.click("soft")} className="btn btn-ghost">
                {t("contact.vcard")}
                <Down />
              </a>
              <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" onClick={() => sound.click("pop")} className="btn btn-ghost">
                {ar ? "زيارة الاستوديو الكامل" : "Visit the studio"}
                <Go />
              </a>
            </div>
            <a
              href="https://black-mak.github.io/muhamed-cv/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 hidden items-center gap-5 border-t border-line pt-6 sm:flex"
            >
              {/* A static, scannable vector. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={assetPath("/qr-cv.svg")} alt="QR code, black-mak.github.io/muhamed-cv" width="104" height="104" className="shrink-0" />
              <span className="text-[0.95rem] text-muted">
                {t("contact.qrNote")}
                <span className="latin force-ltr mt-1 block font-bold !leading-normal text-ink">black-mak.github.io/muhamed-cv</span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
